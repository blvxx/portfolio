$ErrorActionPreference = "Stop"

$global:SyncTestCalls = [System.Collections.Generic.List[string]]::new()
$global:SyncTestAdds = [System.Collections.Generic.List[string]]::new()
$global:SyncTestEdits = [System.Collections.Generic.List[string]]::new()
$global:SyncTestCreatedLabels = [System.Collections.Generic.List[string]]::new()
$global:SyncTestFailOnPortfolio = $false
$global:SyncTestBoardUrls = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
[void]$global:SyncTestBoardUrls.Add("https://github.com/blvxx/E2E-Automation/issues/10")
$global:SyncTestRepositoryLabels = @{
    "E2E-Automation" = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
    "portfolio" = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
}
foreach ($repoName in @("E2E-Automation", "portfolio")) {
    foreach ($labelName in @("bug", "enhancement", "documentation", "duplicate")) {
        [void]$global:SyncTestRepositoryLabels[$repoName].Add($labelName)
    }
}

function gh {
    $arguments = @($args)
    $global:SyncTestCalls.Add(($arguments -join " "))
    $global:LASTEXITCODE = 0

    if ($arguments.Count -lt 2) {
        throw "Unexpected gh invocation: $($arguments -join ' ')"
    }

    $command = "$($arguments[0]) $($arguments[1])"

    if ($arguments[0] -eq "api") {
        if ($arguments[1] -eq "user") {
            Write-Output "blvxx"
            return
        }

        if ($arguments[1] -eq "--paginate") {
            $repositoryMatch = [regex]::Match($arguments[2], "repos/blvxx/([^/]+)/labels")
            if (-not $repositoryMatch.Success) { throw "Unexpected label-list endpoint: $($arguments[2])" }
            $repoName = $repositoryMatch.Groups[1].Value
            foreach ($labelName in $global:SyncTestRepositoryLabels[$repoName]) {
                Write-Output $labelName
            }
            return
        }

        if ($arguments -contains "POST") {
            $repositoryMatch = [regex]::Match($arguments[1], "repos/blvxx/([^/]+)/labels")
            if (-not $repositoryMatch.Success) { throw "Unexpected label-create endpoint: $($arguments[1])" }
            $repoName = $repositoryMatch.Groups[1].Value
            $nameField = $arguments | Where-Object { $_ -like "name=priority:*" } | Select-Object -First 1
            if ($nameField) {
                $labelName = $nameField.Substring("name=".Length)
                $global:SyncTestCreatedLabels.Add($labelName)
                [void]$global:SyncTestRepositoryLabels[$repoName].Add($labelName)
            }
            return
        }

        throw "Unexpected GitHub API call in test: $($arguments -join ' ')"
    }

    switch ($command) {
        "auth status" { return }
        "project view" {
            Write-Output "Blvxx Engineering Board"
            return
        }
        "project field-list" {
            $fieldList = @{
                fields = @(
                    @{
                        name = "Priority"
                        options = @(
                            @{ name = "P0" },
                            @{ name = "P1" },
                            @{ name = "P2" },
                            @{ name = "P3" }
                        )
                    }
                )
            }
            Write-Output (ConvertTo-Json -InputObject $fieldList -Depth 8 -Compress)
            return
        }
        "project item-list" {
            foreach ($url in $global:SyncTestBoardUrls) {
                Write-Output $url
            }
            return
        }
        "repo list" {
            Write-Output "E2E-Automation"
            Write-Output "portfolio"
            return
        }
        "issue list" {
            $repoIndex = [Array]::IndexOf($arguments, "--repo")
            $repo = $arguments[$repoIndex + 1]
            if ($repo -eq "blvxx/E2E-Automation") {
                $items = @(
                    @{ url = "https://github.com/blvxx/E2E-Automation/issues/10"; labels = @(@{ name = "priority:p1" }) },
                    @{ url = "https://github.com/blvxx/E2E-Automation/issues/11"; labels = @(@{ name = "priority:p0" }) },
                    @{ url = "https://github.com/blvxx/E2E-Automation/issues/14"; labels = @(@{ name = "priority:p1" }, @{ name = "priority:p2" }) },
                    @{ url = "https://github.com/blvxx/E2E-Automation/issues/15"; labels = @(@{ name = "bug" }) }
                )
            }
            elseif ($repo -eq "blvxx/portfolio") {
                if ($global:SyncTestFailOnPortfolio) {
                    $global:LASTEXITCODE = 1
                    Write-Output "simulated read failure"
                    return
                }
                $items = @(
                    @{ url = "https://github.com/blvxx/portfolio/issues/12"; labels = @(@{ name = "priority:p2" }) }
                )
            }
            else {
                throw "Unexpected repository in issue query: $repo"
            }
            Write-Output (ConvertTo-Json -InputObject $items -Depth 8 -Compress)
            return
        }
        "pr list" {
            $repoIndex = [Array]::IndexOf($arguments, "--repo")
            $repo = $arguments[$repoIndex + 1]
            if ($repo -eq "blvxx/E2E-Automation") {
                $items = @(
                    @{ url = "https://github.com/blvxx/E2E-Automation/pull/13"; labels = @(@{ name = "priority:p3" }) }
                )
            }
            elseif ($repo -eq "blvxx/portfolio") {
                $items = @()
            }
            else {
                throw "Unexpected repository in PR query: $repo"
            }
            Write-Output (ConvertTo-Json -InputObject $items -Depth 8 -Compress)
            return
        }
        "project item-add" {
            $urlIndex = [Array]::IndexOf($arguments, "--url")
            $url = $arguments[$urlIndex + 1]
            $global:SyncTestAdds.Add($url)
            [void]$global:SyncTestBoardUrls.Add($url)
            return
        }
        "project item-edit" {
            $urlIndex = [Array]::IndexOf($arguments, "--url")
            $valueIndex = [Array]::IndexOf($arguments, "--value")
            $global:SyncTestEdits.Add(("{0}={1}" -f $arguments[$urlIndex + 1], $arguments[$valueIndex + 1]))
            return
        }
        default {
            throw "Unexpected gh command in test: $($arguments -join ' ')"
        }
    }
}

function Assert-Check {
    param([object]$Condition, [string]$Message)
    if (-not [bool]$Condition) {
        throw "Assertion failed: $Message"
    }
}

$testDirectory = Join-Path $env:TEMP ("blvxx-project-sync-test-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $testDirectory -Force | Out-Null
$testLog = Join-Path $testDirectory "sync.log"
$scriptPath = Join-Path $PSScriptRoot "..\scripts\sync_public_project_items.ps1"

# First real sync: create canonical labels, add missing items, and apply explicit priorities.
& $scriptPath -Owner "blvxx" -ProjectNumber 2 -LogPath $testLog

Assert-Check ($global:SyncTestAdds.Count -eq 5) "five missing open issues/PRs should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/E2E-Automation/issues/11") "new E2E issue should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/portfolio/issues/12") "new portfolio issue should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/E2E-Automation/pull/13") "new E2E pull request should be added"
Assert-Check ($global:SyncTestEdits.Count -eq 4) "four unambiguous canonical priority labels should update Priority"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/E2E-Automation/issues/10=P1") "existing item should receive the explicit P1 label"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/E2E-Automation/issues/11=P0") "new P0 item should receive Priority P0"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/portfolio/issues/12=P2") "new P2 item should receive Priority P2"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/E2E-Automation/pull/13=P3") "new P3 PR should receive Priority P3"
Assert-Check (-not ($global:SyncTestEdits -match "issues/14=")) "conflicting priority labels must not update Priority"
Assert-Check (-not ($global:SyncTestEdits -match "issues/15=")) "items without a priority label must remain unchanged"
Assert-Check ($global:SyncTestCreatedLabels.Count -eq 8) "four canonical labels should be created in each public test repository"
Assert-Check (($global:SyncTestCalls -join [Environment]::NewLine) -match "repo list blvxx --visibility public") "repository discovery must explicitly be public-only"
Assert-Check (($global:SyncTestCalls -join [Environment]::NewLine) -notmatch "private|isPrivate") "private repository discovery must not occur"

# The project inventory, label set and priority state are now populated; reruns are no-ops.
$global:SyncTestAdds.Clear()
$global:SyncTestEdits.Clear()
$global:SyncTestCreatedLabels.Clear()
& $scriptPath -Owner "blvxx" -ProjectNumber 2 -LogPath $testLog
Assert-Check ($global:SyncTestAdds.Count -eq 0) "a second sync must not re-add already linked items"
Assert-Check ($global:SyncTestEdits.Count -eq 0) "unchanged priority labels must not cause repeated field writes"
Assert-Check ($global:SyncTestCreatedLabels.Count -eq 0) "existing priority labels must not be recreated"

# Dry run must never create labels, add items, or edit fields.
$global:SyncTestCalls.Clear()
$global:SyncTestAdds.Clear()
$global:SyncTestEdits.Clear()
$global:SyncTestCreatedLabels.Clear()
& $scriptPath -Owner "blvxx" -ProjectNumber 2 -DryRun -LogPath $testLog
Assert-Check ($global:SyncTestAdds.Count -eq 0) "dry run must not add Project items"
Assert-Check ($global:SyncTestEdits.Count -eq 0) "dry run must not update Project fields"
Assert-Check ($global:SyncTestCreatedLabels.Count -eq 0) "dry run must not create repository labels"
Assert-Check (-not ($global:SyncTestCalls -match "project item-add ")) "dry run must not call project item-add"
Assert-Check (-not ($global:SyncTestCalls -match "project item-edit ")) "dry run must not call project item-edit"

# A failed read from any public repository must abort before label, item or field writes.
$global:SyncTestCalls.Clear()
$global:SyncTestAdds.Clear()
$global:SyncTestEdits.Clear()
$global:SyncTestCreatedLabels.Clear()
$global:SyncTestFailOnPortfolio = $true
$readFailureCaught = $false
try {
    & $scriptPath -Owner "blvxx" -ProjectNumber 2 -LogPath $testLog
}
catch {
    $readFailureCaught = $true
}
$global:LASTEXITCODE = 0
Assert-Check $readFailureCaught "a simulated repository read outage must fail the sync"
Assert-Check ($global:SyncTestAdds.Count -eq 0) "read failure must happen before any Project item additions"
Assert-Check ($global:SyncTestEdits.Count -eq 0) "read failure must happen before any Project field edits"
Assert-Check ($global:SyncTestCreatedLabels.Count -eq 0) "read failure must happen before priority label creation"
$global:SyncTestFailOnPortfolio = $false

Write-Host "Public project sync tests passed: public-only discovery, label creation, duplicate prevention, explicit priority mapping, conflict handling, dry-run safety and fail-closed reads."
