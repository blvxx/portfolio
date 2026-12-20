[CmdletBinding()]
param(
    [string]$Owner = "blvxx",
    [int]$ProjectNumber = 2,
    [switch]$DryRun,
    [string]$CacheRoot,
    [string]$LogPath
)

$ErrorActionPreference = "Stop"
$ManifestRelativePath = "scripts/sync-manifest.json"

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

if ([string]::IsNullOrWhiteSpace($CacheRoot)) {
    if ([string]::IsNullOrWhiteSpace($env:LOCALAPPDATA)) {
        throw "LOCALAPPDATA is not available. Pass -CacheRoot explicitly."
    }
    $CacheRoot = Join-Path $env:LOCALAPPDATA "BlvxxEngineeringBoardSync"
}

if ([string]::IsNullOrWhiteSpace($LogPath)) {
    $LogPath = Join-Path $CacheRoot "sync.log"
}

$releasesRoot = Join-Path $CacheRoot "releases"
New-Item -ItemType Directory -Path $CacheRoot -Force | Out-Null
New-Item -ItemType Directory -Path $releasesRoot -Force | Out-Null

function Write-RunnerLog {
    param([string]$Message)
    $line = "[{0}] [updater] {1}" -f (Get-Date).ToString("yyyy-MM-dd HH:mm:ss"), $Message
    Write-Host $line
    Add-Content -LiteralPath $LogPath -Value $line -Encoding UTF8
}

function Read-SyncManifest {
    param([string]$ManifestPath)

    if (-not (Test-Path -LiteralPath $ManifestPath -PathType Leaf)) {
        throw "Sync manifest is missing: $ManifestPath"
    }

    $manifestText = Get-Content -LiteralPath $ManifestPath -Raw -Encoding UTF8
    if ($manifestText -match "(?i)<!doctype\s+html|<html") {
        throw "The downloaded manifest is an HTML page, not JSON."
    }

    $manifest = ConvertFrom-Json -InputObject $manifestText
    if ($manifest.version -notmatch "^\d{4}\.\d{2}\.\d{2}\.\d+$") {
        throw "Manifest version must use YYYY.MM.DD.N format."
    }

    $files = @($manifest.files)
    if ($files.Count -lt 1 -or $files.Count -gt 12) {
        throw "Manifest must contain between 1 and 12 PowerShell files."
    }

    $seenNames = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
    $entrypointFound = $false

    foreach ($file in $files) {
        $relativePath = [string]$file
        if ($relativePath -notmatch "^scripts/[A-Za-z0-9._-]+\.ps1$") {
            throw "Manifest contains an unsafe or unsupported file path: $relativePath"
        }

        $name = Split-Path -Leaf $relativePath
        if (-not $seenNames.Add($name)) {
            throw "Manifest contains duplicate file names: $name"
        }

        if ($relativePath -eq [string]$manifest.entrypoint) {
            $entrypointFound = $true
        }
    }

    if (-not $entrypointFound) {
        throw "Manifest entrypoint is not included in its file list."
    }

    return $manifest
}

function Test-SyncRelease {
    param(
        [string]$Directory,
        [string]$ExpectedVersion
    )

    $manifestPath = Join-Path $Directory "sync-manifest.json"
    $manifest = Read-SyncManifest -ManifestPath $manifestPath

    if ($manifest.version -ne $ExpectedVersion) {
        throw "Cached manifest version does not match its release directory."
    }

    foreach ($relativePath in @($manifest.files)) {
        $fileName = Split-Path -Leaf ([string]$relativePath)
        $filePath = Join-Path $Directory $fileName
        if (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
            throw "Cached release file is missing: $fileName"
        }

        $source = Get-Content -LiteralPath $filePath -Raw -Encoding UTF8
        if ($source -match "(?i)<!doctype\s+html|<html") {
            throw "Cached release contains HTML instead of PowerShell: $fileName"
        }

        $versionMarker = [regex]::Match(
            $source,
            "(?m)^# Blvxx-Project-Sync-Version:\s*([0-9]{4}\.[0-9]{2}\.[0-9]{2}\.[0-9]+)\s*$"
        )
        if (-not $versionMarker.Success -or $versionMarker.Groups[1].Value -ne $ExpectedVersion) {
            throw "Version marker mismatch in $fileName."
        }

        if ($source -match "[^\x00-\x7F]") {
            throw "PowerShell release source must remain ASCII-only: $fileName"
        }
    }

    $entrypointName = Split-Path -Leaf ([string]$manifest.entrypoint)
    $entrypointPath = Join-Path $Directory $entrypointName
    if (-not (Test-Path -LiteralPath $entrypointPath -PathType Leaf)) {
        throw "Cached entrypoint is missing: $entrypointName"
    }

    return [pscustomobject]@{
        Version = [string]$manifest.version
        Directory = $Directory
        EntryPoint = $entrypointPath
        Manifest = $manifest
    }
}

function Get-LatestCachedRelease {
    $directories = @(Get-ChildItem -LiteralPath $releasesRoot -Directory -ErrorAction SilentlyContinue)
    $ordered = @(
        $directories |
            Where-Object { $_.Name -match "^\d{4}\.\d{2}\.\d{2}\.\d+$" } |
            Sort-Object { [version]$_.Name } -Descending
    )

    foreach ($directory in $ordered) {
        try {
            return (Test-SyncRelease -Directory $directory.FullName -ExpectedVersion $directory.Name)
        }
        catch {
            Write-RunnerLog "Ignoring invalid cached release $($directory.Name): $($_.Exception.Message)"
        }
    }

    return $null
}

function Update-SyncRelease {
    $stageDirectory = Join-Path $env:TEMP ("BlvxxEngineeringBoardSync-stage-" + [guid]::NewGuid().ToString("N"))
    New-Item -ItemType Directory -Path $stageDirectory -Force | Out-Null

    try {
        $manifestStagePath = Join-Path $stageDirectory "sync-manifest.json"
        Save-GitHubFile -RelativePath $ManifestRelativePath -Destination $manifestStagePath

        $manifest = Read-SyncManifest -ManifestPath $manifestStagePath
        foreach ($relativePath in @($manifest.files)) {
            $relativePath = [string]$relativePath
            $fileName = Split-Path -Leaf $relativePath
            $stagePath = Join-Path $stageDirectory $fileName
            Save-GitHubFile -RelativePath $relativePath -Destination $stagePath
        }

        $downloadedRelease = Test-SyncRelease -Directory $stageDirectory -ExpectedVersion ([string]$manifest.version)
        $releaseDirectory = Join-Path $releasesRoot $downloadedRelease.Version

        if (Test-Path -LiteralPath $releaseDirectory -PathType Container) {
            $existingRelease = Test-SyncRelease -Directory $releaseDirectory -ExpectedVersion $downloadedRelease.Version

            foreach ($relativePath in @($manifest.files)) {
                $fileName = Split-Path -Leaf ([string]$relativePath)
                $stagedHash = (Get-FileHash -LiteralPath (Join-Path $stageDirectory $fileName) -Algorithm SHA256).Hash
                $cachedHash = (Get-FileHash -LiteralPath (Join-Path $releaseDirectory $fileName) -Algorithm SHA256).Hash
                if ($stagedHash -ne $cachedHash) {
                    throw "Release $($downloadedRelease.Version) already exists with different content. Increment the manifest version."
                }
            }

            return $existingRelease
        }

        New-Item -ItemType Directory -Path $releaseDirectory -Force | Out-Null
        foreach ($relativePath in @($manifest.files)) {
            $fileName = Split-Path -Leaf ([string]$relativePath)
            Copy-Item -LiteralPath (Join-Path $stageDirectory $fileName) -Destination (Join-Path $releaseDirectory $fileName) -Force
        }
        Copy-Item -LiteralPath $manifestStagePath -Destination (Join-Path $releaseDirectory "sync-manifest.json") -Force

        return (Test-SyncRelease -Directory $releaseDirectory -ExpectedVersion $downloadedRelease.Version)
    }
    finally {
        if (Test-Path -LiteralPath $stageDirectory -PathType Container) {
            Remove-Item -LiteralPath $stageDirectory -Recurse -Force -ErrorAction SilentlyContinue
        }
    }
}

try {
    $release = $null

    try {
        $release = Update-SyncRelease
        Write-RunnerLog "Using latest published sync release $($release.Version)."
    }
    catch {
        Write-RunnerLog "Update check failed; keeping the last known-good release. Reason: $($_.Exception.Message)"
        $release = Get-LatestCachedRelease
    }

    if ($null -eq $release) {
        throw "No valid sync release is cached and the latest release could not be downloaded."
    }

    Write-RunnerLog "Starting release $($release.Version) for $Owner Project #$ProjectNumber."
    # Use named hashtable splatting so Owner can never shift into the
    # numeric ProjectNumber parameter on Windows PowerShell 5.1.
    $syncParameters = @{
        Owner = [string]$Owner
        ProjectNumber = [int]$ProjectNumber
        LogPath = [string]$LogPath
    }
    if ($DryRun) {
        $syncParameters["DryRun"] = $true
    }

    & $release.EntryPoint @syncParameters
    Write-RunnerLog "Release $($release.Version) completed successfully."
    return
}
catch {
    Write-RunnerLog "ERROR: $($_.Exception.Message)"
    throw
}
