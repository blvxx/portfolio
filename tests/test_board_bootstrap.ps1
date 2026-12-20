$ErrorActionPreference = "Stop"

$global:BoardTestMode = "new"
$global:BoardTestFieldListCount = 0
$global:BoardTestCalls = [System.Collections.Generic.List[string]]::new()
$global:BoardTestLinkedMessage = "already linked to this project"

function gh {
    $arguments = @($args)
    $global:BoardTestCalls.Add(($arguments -join " "))
    $global:LASTEXITCODE = 0

    if ($arguments.Count -lt 2) {
        throw "Unexpected gh invocation: $($arguments -join ' ')"
    }

    $command = "$($arguments[0]) $($arguments[1])"
    switch ($command) {
        "auth status" {
            return
        }
        "project list" {
            if ($global:BoardTestMode -eq "new") {
                Write-Output "[]"
            }
            else {
                Write-Output '[{"number":17,"title":"Blvxx Engineering Board"}]'
            }
            return
        }
        "project create" {
            Write-Output '{"number":17,"title":"Blvxx Engineering Board"}'
            return
        }
        "project edit" {
            return
        }
        "project field-list" {
            $global:BoardTestFieldListCount++
            $fields = @(
                @{ name = "Priority" },
                @{ name = "Project" },
                @{ name = "Work item kind" },
                @{ name = "Effort points" }
            )
            if ($global:BoardTestMode -eq "new" -and $global:BoardTestFieldListCount -eq 1) {
                Write-Output "[]"
            }
            else {
                Write-Output ($fields | ConvertTo-Json -Compress)
            }
            return
        }
        "project field-create" {
            return
        }
        "repo list" {
            Write-Output "public-alpha"
            Write-Output "public-beta"
            return
        }
        "project link" {
            if ($global:BoardTestMode -eq "existing") {
                $global:LASTEXITCODE = 1
                Write-Output $global:BoardTestLinkedMessage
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

    if ($Condition -is [bool]) {
        $passed = $Condition
    }
    elseif ($null -eq $Condition) {
        $passed = $false
    }
    elseif ($Condition -is [System.Array]) {
        $passed = ($Condition.Count -gt 0)
    }
    else {
        $passed = [bool]$Condition
    }

    if (-not $passed) {
        throw "Assertion failed: $Message"
    }
}

$bootstrapPath = Join-Path $PSScriptRoot "..\scripts\create_engineering_board.ps1"

# First run: create the board, missing fields and links.
$global:BoardTestMode = "new"
$global:BoardTestFieldListCount = 0
$global:BoardTestCalls.Clear()
& $bootstrapPath -Owner "blvxx" -Title "Blvxx Engineering Board"

$firstCalls = @($global:BoardTestCalls)
Assert-Check ($firstCalls -match "^project create ") "a missing board should be created"
Assert-Check (@($firstCalls | Where-Object { $_ -match "^project field-create " }).Count -eq 4) "four custom fields should be created"
Assert-Check ($firstCalls -match '^repo list blvxx --visibility public ') "repository discovery must be public-only"
Assert-Check ($firstCalls -match '^project link 17 --owner blvxx --repo public-alpha$') "first public repository should be linked"
Assert-Check ($firstCalls -match '^project link 17 --owner blvxx --repo public-beta$') "second public repository should be linked"
Assert-Check (($firstCalls -join "`n") -notmatch "isPrivate|private-repo") "private repository inventory must never be enumerated"

# Second run: reuse the board, retain fields and tolerate links that already exist.
$global:BoardTestMode = "existing"
$global:BoardTestFieldListCount = 0
$global:BoardTestCalls.Clear()
& $bootstrapPath -Owner "blvxx" -Title "Blvxx Engineering Board"

$secondCalls = @($global:BoardTestCalls)
Assert-Check (-not ($secondCalls -match "^project create ")) "rerun must reuse the existing board"
Assert-Check (@($secondCalls | Where-Object { $_ -match "^project field-create " }).Count -eq 0) "rerun must not recreate existing fields"
Assert-Check (@($secondCalls | Where-Object { $_ -match "^project link " }).Count -eq 2) "rerun should re-check only the public repository links"

Write-Host "Board bootstrap tests passed: create, field setup, public-only linking and idempotent rerun."
