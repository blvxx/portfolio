[CmdletBinding()]
param(
    [string]$Owner = "blvxx",
    [int]$ProjectNumber = 2,
    [switch]$DryRun,
    [string]$LogPath
)

$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($LogPath)) {
    $baseDirectory = if ($env:LOCALAPPDATA) { $env:LOCALAPPDATA } else { $env:TEMP }
    $LogPath = Join-Path $baseDirectory "BlvxxEngineeringBoardSync\sync.log"
}

$logDirectory = Split-Path -Parent $LogPath
if ($logDirectory -and -not (Test-Path -LiteralPath $logDirectory)) {
    New-Item -ItemType Directory -Path $logDirectory -Force | Out-Null
}

function Write-Log {
    param([string]$Message)
    $line = "[{0}] {1}" -f (Get-Date).ToString("yyyy-MM-dd HH:mm:ss"), $Message
    Write-Host $line
    Add-Content -LiteralPath $LogPath -Value $line -Encoding UTF8
}

function Invoke-GhLines {
    param(
        [string[]]$Arguments,
        [string]$FailureMessage
    )

    $output = & gh @Arguments 2>&1
    $exitCode = $LASTEXITCODE
    if ($exitCode -ne 0) {
        $detail = ($output | Out-String).Trim()
        if ($detail) {
            throw ($FailureMessage + [Environment]::NewLine + $detail)
        }
        throw $FailureMessage
    }

    $lines = @(
        $output |
            ForEach-Object { "$_".Trim() } |
            Where-Object { -not [string]::IsNullOrWhiteSpace($_) }
    )
    return $lines
}

try {
    if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
        throw "GitHub CLI was not found. Install it from https://cli.github.com/."
    }

    Invoke-GhLines -Arguments @("auth", "status", "--hostname", "github.com") -FailureMessage "GitHub CLI is not authenticated. Run gh auth login once." | Out-Null

    $loginLines = @(Invoke-GhLines -Arguments @("api", "user", "--jq", ".login") -FailureMessage "Could not read the authenticated GitHub account.")
    $login = ($loginLines -join "").Trim()
    if ($login -ne $Owner) {
        throw "Authenticated GitHub account is '$login'; expected '$Owner'. No project changes were made."
    }

    $projectTitleLines = @(Invoke-GhLines -Arguments @("project", "view", "$ProjectNumber", "--owner", $Owner, "--format", "json", "--jq", ".title") -FailureMessage "Could not read GitHub Project #$ProjectNumber.")
    $projectTitle = ($projectTitleLines -join "").Trim()
    if ($projectTitle -ne "Blvxx Engineering Board") {
        throw "Project #$ProjectNumber is '$projectTitle', not 'Blvxx Engineering Board'. No project changes were made."
    }

    # Security boundary: discover repositories with an explicit PUBLIC visibility filter.
    $repoNames = @(Invoke-GhLines -Arguments @("repo", "list", $Owner, "--visibility", "public", "--limit", "1000", "--json", "name", "--jq", ".[].name") -FailureMessage "Could not discover public repositories for $Owner.")
    if ($repoNames.Count -eq 0) {
        throw "GitHub returned no public repositories. No project changes were made."
    }

    # Fetch the complete known item URL set before writing anything.
    $existingUrls = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
    $existingItemUrls = @(Invoke-GhLines -Arguments @("project", "item-list", "$ProjectNumber", "--owner", $Owner, "--limit", "1000", "--format", "json", "--jq", ".items[] | select(.content.url != null) | .content.url") -FailureMessage "Could not read current Project items.")
    foreach ($url in $existingItemUrls) {
        [void]$existingUrls.Add($url)
    }

    $candidateUrls = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
    $candidateList = [System.Collections.Generic.List[object]]::new()

    foreach ($repoName in $repoNames) {
        if ($repoName -match "/" -or $repoName -match "[\s]") {
            throw "Unexpected repository name returned by the public-only inventory: '$repoName'."
        }

        $fullName = "$Owner/$repoName"
        Write-Log "Scanning public repository $fullName"

        $issueUrls = @(Invoke-GhLines -Arguments @("issue", "list", "--repo", $fullName, "--state", "open", "--limit", "1000", "--json", "url", "--jq", ".[].url") -FailureMessage "Could not list open issues in $fullName.")
        foreach ($url in $issueUrls) {
            if ($url -notmatch "^https://github\.com/$([regex]::Escape($Owner))/$([regex]::Escape($repoName))/issues/\d+$") {
                throw "Unexpected issue URL returned for ${fullName}: $url"
            }
            if (-not $existingUrls.Contains($url) -and $candidateUrls.Add($url)) {
                $candidateList.Add([pscustomobject]@{ Repository = $fullName; Kind = "Issue"; Url = $url })
            }
        }

        $prUrls = @(Invoke-GhLines -Arguments @("pr", "list", "--repo", $fullName, "--state", "open", "--limit", "1000", "--json", "url", "--jq", ".[].url") -FailureMessage "Could not list open pull requests in $fullName.")
        foreach ($url in $prUrls) {
            if ($url -notmatch "^https://github\.com/$([regex]::Escape($Owner))/$([regex]::Escape($repoName))/pull/\d+$") {
                throw "Unexpected pull request URL returned for ${fullName}: $url"
            }
            if (-not $existingUrls.Contains($url) -and $candidateUrls.Add($url)) {
                $candidateList.Add([pscustomobject]@{ Repository = $fullName; Kind = "Pull request"; Url = $url })
            }
        }
    }

    Write-Log ("Public repositories scanned: {0}" -f $repoNames.Count)
    Write-Log ("Existing Project items: {0}" -f $existingUrls.Count)
    Write-Log ("New open issues / pull requests found: {0}" -f $candidateList.Count)

    if ($DryRun) {
        foreach ($candidate in $candidateList) {
            Write-Log ("DRY RUN - would add {0}: {1}" -f $candidate.Kind, $candidate.Url)
        }
        Write-Log "Dry run finished. No Project items were changed."
        return
    }

    $added = 0
    $alreadyPresent = 0
    foreach ($candidate in $candidateList) {
        $addOutput = & gh project item-add "$ProjectNumber" --owner $Owner --url $candidate.Url 2>&1
        $exitCode = $LASTEXITCODE
        if ($exitCode -eq 0) {
            $added++
            [void]$existingUrls.Add($candidate.Url)
            Write-Log ("Added {0}: {1}" -f $candidate.Kind, $candidate.Url)
            continue
        }

        $detail = ($addOutput | Out-String).Trim()
        if ($detail -match "(?i)already (exists|added|in the project)|already linked to the project|duplicate") {
            $alreadyPresent++
            [void]$existingUrls.Add($candidate.Url)
            Write-Log ("Skipped duplicate: {0}" -f $candidate.Url)
            continue
        }

        throw ("Could not add {0} to Project #{1}: {2}" -f $candidate.Url, $ProjectNumber, $detail)
    }

    Write-Log ("Sync completed. Added: {0}; duplicates skipped: {1}; repositories: {2}." -f $added, $alreadyPresent, $repoNames.Count)
    return
}
catch {
    Write-Log ("ERROR: {0}" -f $_.Exception.Message)
    throw
}
