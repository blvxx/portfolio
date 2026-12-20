$ErrorActionPreference = "Stop"

$global:SyncTestCalls = [System.Collections.Generic.List[string]]::new()
$global:SyncTestAdds = [System.Collections.Generic.List[string]]::new()

function gh {
    $arguments = @($args)
    $global:SyncTestCalls.Add(($arguments -join " "))
    $global:LASTEXITCODE = 0

    if ($arguments.Count -lt 2) {
        throw "Unexpected gh invocation: $($arguments -join ' ')"
    }

    $command = "$($arguments[0]) $($arguments[1])"
    switch ($command) {
        "auth status" { return }
        "api user" {
            Write-Output "blvxx"
            return
        }
        "project view" {
            Write-Output "Blvxx Engineering Board"
            return
        }
        "project item-list" {
            # Mirror the --jq projection: return one URL already present on the board.
            Write-Output "https://github.com/blvxx/E2E-Automation/issues/10"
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
                Write-Output "https://github.com/blvxx/E2E-Automation/issues/10"
                Write-Output "https://github.com/blvxx/E2E-Automation/issues/11"
            }
            elseif ($repo -eq "blvxx/portfolio") {
                Write-Output "https://github.com/blvxx/portfolio/issues/12"
            }
            else {
                throw "Unexpected repository in issue query: $repo"
            }
            return
        }
        "pr list" {
            $repoIndex = [Array]::IndexOf($arguments, "--repo")
            $repo = $arguments[$repoIndex + 1]
            if ($repo -eq "blvxx/E2E-Automation") {
                Write-Output "https://github.com/blvxx/E2E-Automation/pull/13"
            }
            elseif ($repo -ne "blvxx/portfolio") {
                throw "Unexpected repository in PR query: $repo"
            }
            return
        }
        "project item-add" {
            $urlIndex = [Array]::IndexOf($arguments, "--url")
            $global:SyncTestAdds.Add($arguments[$urlIndex + 1])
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

$testLog = Join-Path $env:TEMP "blvxx-project-sync-test.log"
if (Test-Path -LiteralPath $testLog) {
    Remove-Item -LiteralPath $testLog -Force
}

$scriptPath = Join-Path $PSScriptRoot "..\scripts\sync_public_project_items.ps1"

# Real run: skip the item already in the Project and add the two new issues plus one PR.
& $scriptPath -Owner "blvxx" -ProjectNumber 2 -LogPath $testLog
Assert-Check ($global:SyncTestAdds.Count -eq 3) "three missing public items should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/E2E-Automation/issues/11") "new E2E issue should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/portfolio/issues/12") "new portfolio issue should be added"
Assert-Check ($global:SyncTestAdds -contains "https://github.com/blvxx/E2E-Automation/pull/13") "new E2E pull request should be added"
Assert-Check ($global:SyncTestCalls -match "repo list blvxx --visibility public") "repository discovery must explicitly be public-only"
Assert-Check (($global:SyncTestCalls -join [Environment]::NewLine) -notmatch "private|isPrivate") "private repository discovery must not occur"

# Dry run: report candidates but make no item-add calls.
$global:SyncTestCalls.Clear()
$global:SyncTestAdds.Clear()
& $scriptPath -Owner "blvxx" -ProjectNumber 2 -DryRun -LogPath $testLog
Assert-Check ($global:SyncTestAdds.Count -eq 0) "dry run must not add Project items"
Assert-Check (-not ($global:SyncTestCalls -match "^project item-add ")) "dry run must not call project item-add"

Write-Host "Public project sync tests passed: public-only discovery, duplicate skipping, issue/PR addition and dry-run safety."
