$ErrorActionPreference = "Stop"

$global:SyncTestCalls = [System.Collections.Generic.List[string]]::new()
$global:SyncTestAdds = [System.Collections.Generic.List[string]]::new()
$global:SyncTestEdits = [System.Collections.Generic.List[string]]::new()
$global:SyncTestKindEdits = [System.Collections.Generic.List[string]]::new()
$global:SyncTestCreatedLabels = [System.Collections.Generic.List[string]]::new()
$global:SyncTestIssueLabelWrites = [System.Collections.Generic.List[string]]::new()
$global:SyncTestIssue15Labels = @(@{ name = "bug" })
$global:SyncTestIssue17Labels = @()
$russianPilotWord = -join @([char]0x043F, [char]0x0438, [char]0x043B, [char]0x043E, [char]0x0442)
$russianPilotTitle = "Recruit " + $russianPilotWord + "nye teams"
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
    if ($PSVersionTable.PSVersion.Major -lt 6 -and [Console]::OutputEncoding.WebName -ne "utf-8") {
        throw "Windows PowerShell 5.1 native GitHub CLI output must be decoded as UTF-8."
    }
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

        if ($arguments -contains "POST" -and $arguments[1] -match "^repos/blvxx/([^/]+)/issues/(\d+)/labels$") {
            foreach ($argument in $arguments) {
                if ($argument.StartsWith("labels[]=", [System.StringComparison]::Ordinal)) {
                    $labelName = $argument.Substring("labels[]=".Length)
                    $global:SyncTestIssueLabelWrites.Add($labelName)
                    if ($arguments[1] -match "/issues/15/labels$") {
                        $global:SyncTestIssue15Labels += @{ name = $labelName }
                    }
                    elseif ($arguments[1] -match "/issues/17/labels$") {
                        $global:SyncTestIssue17Labels += @{ name = $labelName }
                    }
                }
            }
            return
        }

        if ($arguments -contains "POST") {
            $repositoryMatch = [regex]::Match($arguments[1], "repos/blvxx/([^/]+)/labels")
            if (-not $repositoryMatch.Success) { throw "Unexpected label-create endpoint: $($arguments[1])" }
            $repoName = $repositoryMatch.Groups[1].Value
            $nameField = $arguments | Where-Object { $_ -like "name=priority:*" -or $_ -like "name=type:*" } | Select-Object -First 1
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
                    },
                    @{
                        name = "Work item kind"
                        options = @(
                            @{ name = "Feature" },
                            @{ name = "Bug" },
                            @{ name = "Tech Debt" },
                            @{ name = "Documentation" },
                            @{ name = "Automation" },
                            @{ name = "Research" },
                            @{ name = "QA" }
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
                    @{ number = 10; title = "Existing explicit issue"; body = ""; url = "https://github.com/blvxx/E2E-Automation/issues/10"; labels = @(@{ name = "priority:p1" }, @{ name = "type:bug" }) },
                    @{ number = 11; title = "Production outage: data loss"; body = ""; url = "https://github.com/blvxx/E2E-Automation/issues/11"; labels = @(@{ name = "priority:p0" }, @{ name = "type:bug" }) },
                    @{ number = 14; title = "Conflicted priority issue"; body = ""; url = "https://github.com/blvxx/E2E-Automation/issues/14"; labels = @(@{ name = "priority:p1" }, @{ name = "priority:p2" }, @{ name = "type:tech-debt" }) },
                    @{ number = 15; title = "Fix report export crash"; body = "The report export crashes for users."; url = "https://github.com/blvxx/E2E-Automation/issues/15"; labels = $global:SyncTestIssue15Labels },
                    @{ number = 17; title = $russianPilotTitle; body = "Pilot recruitment and user discovery."; url = "https://github.com/blvxx/E2E-Automation/issues/17"; labels = $global:SyncTestIssue17Labels }
                )
            }
            elseif ($repo -eq "blvxx/portfolio") {
                if ($global:SyncTestFailOnPortfolio) {
                    $global:LASTEXITCODE = 1
                    Write-Output "simulated read failure"
                    return
                }
                $items = @(
                    @{ number = 12; title = "docs: update the portfolio guide"; body = ""; url = "https://github.com/blvxx/portfolio/issues/12"; labels = @(@{ name = "priority:p2" }, @{ name = "type:documentation" }) }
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
                    @{ number = 13; title = "ci: automate validation"; body = ""; url = "https://github.com/blvxx/E2E-Automation/pull/13"; labels = @(@{ name = "priority:p3" }, @{ name = "type:automation" }) },
                    @{ number = 16; title = "Review behavior"; body = ""; url = "https://github.com/blvxx/E2E-Automation/pull/16"; labels = @(@{ name = "priority:p2" }, @{ name = "type:bug" }, @{ name = "type:feature" }) }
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
            $fieldIndex = [Array]::IndexOf($arguments, "--field")
            $fieldName = $arguments[$fieldIndex + 1]
            $editValue = "{0}={1}" -f $arguments[$urlIndex + 1], $arguments[$valueIndex + 1]
            if ($fieldName -eq "Priority") {
                $global:SyncTestEdits.Add($editValue)
            }
            elseif ($fieldName -eq "Work item kind") {
                $global:SyncTestKindEdits.Add($editValue)
            }
            else {
                throw "Unexpected Project field edit: $fieldName"
            }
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

Assert-Check ($global:SyncTestAdds.Count -eq 7) "seven missing open issues/PRs should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/E2E-Automation/issues/11") "new E2E issue should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/portfolio/issues/12") "new portfolio issue should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/E2E-Automation/pull/13") "new E2E pull request should be added"
Assert-Check ($global:SyncTestEdits.Count -eq 7) "seven unambiguous canonical priority labels should update Priority, including the safe P2 default and Russian research issue"
Assert-Check ($global:SyncTestKindEdits.Count -eq 7) "seven unambiguous type labels should update Work item kind, including automatic classification"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/E2E-Automation/issues/10=P1") "existing item should receive the explicit P1 label"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/E2E-Automation/issues/11=P0") "new P0 item should receive Priority P0"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/portfolio/issues/12=P2") "new P2 item should receive Priority P2"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/E2E-Automation/pull/13=P3") "new P3 PR should receive Priority P3"
Assert-Check (-not ($global:SyncTestEdits -match "issues/14=")) "conflicting priority labels must not update Priority"
Assert-Check ($global:SyncTestEdits -contains "https://github.com/blvxx/E2E-Automation/issues/15=P2") "ordinary unlabeled issue should receive the safe P2 default"
Assert-Check ($global:SyncTestKindEdits -contains "https://github.com/blvxx/E2E-Automation/issues/10=Bug") "explicit type:bug should set Bug"
Assert-Check ($global:SyncTestKindEdits -contains "https://github.com/blvxx/E2E-Automation/issues/14=Tech Debt") "explicit type:tech-debt should set Tech Debt even when Priority conflicts"
Assert-Check ($global:SyncTestKindEdits -contains "https://github.com/blvxx/portfolio/issues/12=Documentation") "explicit type:documentation should set Documentation"
Assert-Check ($global:SyncTestKindEdits -contains "https://github.com/blvxx/E2E-Automation/pull/13=Automation") "explicit type:automation should set Automation"
Assert-Check ($global:SyncTestKindEdits -contains "https://github.com/blvxx/E2E-Automation/issues/15=Bug") "a clear Fix/crash title should receive automatic Bug classification"
Assert-Check ($global:SyncTestKindEdits -contains "https://github.com/blvxx/E2E-Automation/issues/17=Research") "Russian pilot recruitment wording should receive Research classification"
Assert-Check ($global:SyncTestIssueLabelWrites -contains "priority:p2") "automatic classifier should add the P2 label to the source issue"
Assert-Check ($global:SyncTestIssueLabelWrites -contains "type:bug") "automatic classifier should add the Bug type label to the source issue"
Assert-Check ($global:SyncTestIssueLabelWrites -contains "type:research") "automatic classifier should add the Research type label for a Russian title"
Assert-Check (($global:SyncTestCalls -join [Environment]::NewLine) -match "--json number,title,body,url,labels") "issue and PR reads must include title and body for classification"
Assert-Check (-not ($global:SyncTestKindEdits -match "pull/16=")) "conflicting type labels must not update Work item kind"
Assert-Check ($global:SyncTestCreatedLabels.Count -eq 22) "eleven canonical labels should be created in each public test repository, including Research and QA"
Assert-Check (($global:SyncTestCalls -join [Environment]::NewLine) -match "repo list blvxx --visibility public") "repository discovery must explicitly be public-only"
Assert-Check (($global:SyncTestCalls -join [Environment]::NewLine) -notmatch "private|isPrivate") "private repository discovery must not occur"

# The project inventory, label set and priority state are now populated; reruns are no-ops.
$global:SyncTestAdds.Clear()
$global:SyncTestEdits.Clear()
$global:SyncTestKindEdits.Clear()
$global:SyncTestCreatedLabels.Clear()
$global:SyncTestIssueLabelWrites.Clear()
& $scriptPath -Owner "blvxx" -ProjectNumber 2 -LogPath $testLog
Assert-Check ($global:SyncTestIssueLabelWrites.Count -eq 0) "a second sync must not reapply automatic labels"
Assert-Check ($global:SyncTestAdds.Count -eq 0) "a second sync must not re-add already linked items"
Assert-Check ($global:SyncTestEdits.Count -eq 0) "unchanged priority labels must not cause repeated field writes"
Assert-Check ($global:SyncTestKindEdits.Count -eq 0) "unchanged Work item kind labels must not cause repeated field writes"
Assert-Check ($global:SyncTestCreatedLabels.Count -eq 0) "existing canonical labels must not be recreated"

# Dry run must never create labels, add items, or edit fields.
$global:SyncTestCalls.Clear()
$global:SyncTestAdds.Clear()
$global:SyncTestEdits.Clear()
$global:SyncTestKindEdits.Clear()
$global:SyncTestCreatedLabels.Clear()
$global:SyncTestIssueLabelWrites.Clear()
& $scriptPath -Owner "blvxx" -ProjectNumber 2 -DryRun -LogPath $testLog
Assert-Check ($global:SyncTestAdds.Count -eq 0) "dry run must not add Project items"
Assert-Check ($global:SyncTestEdits.Count -eq 0) "dry run must not update Priority"
Assert-Check ($global:SyncTestKindEdits.Count -eq 0) "dry run must not update Work item kind"
Assert-Check ($global:SyncTestCreatedLabels.Count -eq 0) "dry run must not create repository labels"
Assert-Check ($global:SyncTestIssueLabelWrites.Count -eq 0) "dry run must not apply automatic labels to issues or PRs"
Assert-Check (-not ($global:SyncTestCalls -match "project item-add ")) "dry run must not call project item-add"
Assert-Check (-not ($global:SyncTestCalls -match "project item-edit ")) "dry run must not call project item-edit"

# A failed read from any public repository must abort before label, item or field writes.
$global:SyncTestCalls.Clear()
$global:SyncTestAdds.Clear()
$global:SyncTestEdits.Clear()
$global:SyncTestKindEdits.Clear()
$global:SyncTestCreatedLabels.Clear()
$global:SyncTestIssueLabelWrites.Clear()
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
Assert-Check ($global:SyncTestEdits.Count -eq 0) "read failure must happen before any Priority field edits"
Assert-Check ($global:SyncTestKindEdits.Count -eq 0) "read failure must happen before any Work item kind field edits"
Assert-Check ($global:SyncTestCreatedLabels.Count -eq 0) "read failure must happen before canonical label creation"
Assert-Check ($global:SyncTestIssueLabelWrites.Count -eq 0) "read failure must happen before automatic labels are written"
$global:SyncTestFailOnPortfolio = $false

Write-Host "Public project sync tests passed: public-only discovery, canonical priority/type labels, duplicate prevention, explicit field mapping, conflict handling, repeat-run idempotency, dry-run safety and fail-closed reads."
