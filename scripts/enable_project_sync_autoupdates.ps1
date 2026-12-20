[CmdletBinding()]
param(
    [string]$Owner = "blvxx",
    [int]$ProjectNumber = 2
)

$ErrorActionPreference = "Stop"
$stageDirectory = Join-Path $env:TEMP ("BlvxxSyncBootstrap-" + [guid]::NewGuid().ToString("N"))
$installDirectory = Join-Path $env:LOCALAPPDATA "BlvxxEngineeringBoardSync"

function Get-GitHubFileBytes {
    param([string]$RelativePath)

    if ($RelativePath -notmatch "^scripts/[A-Za-z0-9._-]+\.(ps1|json)$") {
        throw "Unsupported GitHub file path: $RelativePath"
    }

    $apiPath = "repos/$Owner/portfolio/contents/$RelativePath"
    $encodedLines = & gh api -X GET $apiPath -f ref=main --jq .content
    $exitCode = $LASTEXITCODE
    if ($exitCode -ne 0) {
        throw "GitHub Contents API could not read $RelativePath (exit code $exitCode)."
    }

    $encoded = ($encodedLines -join "").Trim()
    if ([string]::IsNullOrWhiteSpace($encoded)) {
        throw "GitHub returned empty Base64 content for $RelativePath."
    }

    try {
        return ,([Convert]::FromBase64String($encoded))
    }
    catch {
        throw "GitHub returned invalid Base64 content for $RelativePath."
    }
}

function Save-GitHubFile {
    param(
        [string]$RelativePath,
        [string]$Destination
    )

    $bytes = Get-GitHubFileBytes -RelativePath $RelativePath
    [System.IO.File]::WriteAllBytes($Destination, $bytes)
}

function Get-DownloadedText {
    param([string]$Path)

    if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) {
        throw "Downloaded file is missing: $Path"
    }

    $text = Get-Content -LiteralPath $Path -Raw -Encoding UTF8
    if ([string]::IsNullOrWhiteSpace($text) -or $text -match "(?is)^\s*(?:<!doctype\s+html|<html(?:\s|>))") {
        throw "Download is empty or contains an HTML page instead of source: $Path"
    }
    if ($text -match "[^\x00-\x7F]") {
        throw "PowerShell setup sources must remain ASCII-only: $Path"
    }
    return $text
}

try {
    if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
        throw "GitHub CLI was not found. Install it from https://cli.github.com/."
    }

    & gh auth status --hostname github.com
    if ($LASTEXITCODE -ne 0) {
        throw "GitHub CLI is not authenticated. Run gh auth login once."
    }

    $loginOutput = & gh api user --jq .login
    if ($LASTEXITCODE -ne 0) {
        throw "Could not read the authenticated GitHub account."
    }
    $login = ($loginOutput | Out-String).Trim()
    if ($login -ne $Owner) {
        throw "Authenticated account is '$login'; expected '$Owner'. No files were replaced."
    }

    New-Item -ItemType Directory -Path $stageDirectory -Force | Out-Null
    $manifestPath = Join-Path $stageDirectory "sync-manifest.json"

    Write-Host "Downloading the public sync manifest through GitHub CLI..."
    Save-GitHubFile -RelativePath "scripts/sync-manifest.json" -Destination $manifestPath

    $manifestText = Get-DownloadedText -Path $manifestPath
    $manifest = ConvertFrom-Json -InputObject $manifestText
    if ($manifest.version -notmatch "^\d{4}\.\d{2}\.\d{2}\.\d+$") {
        throw "The public sync manifest has an invalid version."
    }

    $requiredFiles = @(
        "scripts/sync_public_project_items.ps1",
        "scripts/project_priority_mapping.ps1"
    )
    foreach ($requiredPath in $requiredFiles) {
        if (@($manifest.files) -notcontains $requiredPath) {
            throw "Manifest does not include required runtime file: $requiredPath"
        }
    }

    $downloadFiles = @(
        "scripts/sync_public_project_items.ps1",
        "scripts/project_priority_mapping.ps1",
        "scripts/run_project_sync.ps1",
        "scripts/install_project_sync.ps1"
    )

    Write-Host "Downloading and validating the self-updater and runtime files..."
    foreach ($relativePath in $downloadFiles) {
        $fileName = Split-Path -Leaf $relativePath
        $destination = Join-Path $stageDirectory $fileName
        Save-GitHubFile -RelativePath $relativePath -Destination $destination
        $source = Get-DownloadedText -Path $destination

        if ($fileName -eq "sync_public_project_items.ps1" -or $fileName -eq "project_priority_mapping.ps1") {
            $marker = [regex]::Match($source, "(?m)^# Blvxx-Project-Sync-Version:\s*([0-9]{4}\.[0-9]{2}\.[0-9]+\.[0-9]+)\s*$")
            if (-not $marker.Success -or $marker.Groups[1].Value -ne [string]$manifest.version) {
                throw "Runtime version marker does not match manifest in $fileName."
            }
        }
        elseif ($fileName -eq "run_project_sync.ps1") {
            if ($source -notmatch "Get-LatestCachedRelease" -or $source -notmatch "Get-GitHubFileBytes") {
                throw "Downloaded runner failed its content validation."
            }
        }
        elseif ($fileName -eq "install_project_sync.ps1") {
            if ($source -notmatch "RunnerScriptPath" -or $source -notmatch "Register-ScheduledTask") {
                throw "Downloaded installer failed its content validation."
            }
        }
    }

    $mappingSource = Get-Content -LiteralPath (Join-Path $stageDirectory "project_priority_mapping.ps1") -Raw -Encoding UTF8
    if ($mappingSource -notmatch "Get-BoardWorkItemKindFromLabels") {
        throw "Downloaded mapping module does not contain the expected Work item kind mapper."
    }

    New-Item -ItemType Directory -Path $installDirectory -Force | Out-Null
    foreach ($fileName in @(
        "sync_public_project_items.ps1",
        "project_priority_mapping.ps1",
        "run_project_sync.ps1",
        "install_project_sync.ps1"
    )) {
        Copy-Item -LiteralPath (Join-Path $stageDirectory $fileName) -Destination (Join-Path $installDirectory $fileName) -Force
    }
    Copy-Item -LiteralPath $manifestPath -Destination (Join-Path $installDirectory "sync-manifest.json") -Force

    Write-Host ""
    Write-Host "Installing the self-updating runner and updating the existing scheduled task..."
    $installerPath = Join-Path $installDirectory "install_project_sync.ps1"
    $syncPath = Join-Path $installDirectory "sync_public_project_items.ps1"
    $runnerPath = Join-Path $installDirectory "run_project_sync.ps1"

    & $installerPath -Owner $Owner -ProjectNumber $ProjectNumber -SyncScriptPath $syncPath -RunnerScriptPath $runnerPath
    if (-not $?) {
        throw "The local installer did not complete successfully."
    }

    Write-Host ""
    Write-Host "Automatic updates are enabled."
    Write-Host "The existing task now runs the stable updater every hour and at Windows logon."
    Write-Host "Future sync releases are downloaded through the GitHub CLI Contents API; no recurring ZIP or raw-host access is required."
    Write-Host "Last known-good releases are cached under: $(Join-Path $installDirectory 'releases')"
    Write-Host "Log: $(Join-Path $installDirectory 'sync.log')"
}
catch {
    Write-Error $_.Exception.Message
    throw
}
finally {
    if (Test-Path -LiteralPath $stageDirectory -PathType Container) {
        Remove-Item -LiteralPath $stageDirectory -Recurse -Force -ErrorAction SilentlyContinue
    }
}
