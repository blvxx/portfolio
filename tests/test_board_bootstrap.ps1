$ErrorActionPreference = "Stop"

$script:Mode = "new"
$script:FieldListCount = 0
$script:Calls = [System.Collections.Generic.List[string]]::new()
$script:LinkedMessage = "already linked to this project"

function gh {
    $arguments = @($args)
    $script:Calls.Add(($arguments -join " "))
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
            if ($script:Mode -eq "new") {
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
            $script:FieldListCount++
            $fields = @(
                @{ name = "Priority" },
                @{ name = "Project" },
                @{ name = "Type" },
                @{ name = "Estimate" }
            )
            if ($script:Mode -eq "new" -and $script:FieldListCount -eq 1) {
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
            if ($script:Mode -eq "existing") {
                $global:LASTEXITCODE = 1
                Write-Output $script:LinkedMessage
            }
            return
        }
        default {
            throw "Unexpected gh command in test: $($arguments -join ' ')"
        }
    }
}

function Assert-Check {
    param([bool]$Condition, [string]$Message)
    if (-not $Condition) {
        throw "Assertion failed: $Message"
    }
}

$bootstrapPath = Join-Path $PSScriptRoot "..\scripts\create_engineering_board.ps1"

# First run: create the board, missing fields and links.
$script:Mode = "new"
$script:FieldListCount = 0
$script:Calls.Clear()
& $bootstrapPath -Owner "blvxx" -Title "Blvxx Engineering Board"

$firstCalls = @($script:Calls)
Assert-Check ($firstCalls -match "^project create ") "a missing board should be created"
Assert-Check (@($firstCalls | Where-Object { $_ -match "^project field-create " }).Count -eq 4) "four custom fields should be created"
Assert-Check ($firstCalls -match '^repo list blvxx --visibility public ') "repository discovery must be public-only"
Assert-Check ($firstCalls -match '^project link 17 --owner blvxx --repo public-alpha$') "first public repository should be linked"
Assert-Check ($firstCalls -match '^project link 17 --owner blvxx --repo public-beta$') "second public repository should be linked"
Assert-Check (($firstCalls -join "`n") -notmatch "isPrivate|private-repo") "private repository inventory must never be enumerated"

# Second run: reuse the board, retain fields and tolerate links that already exist.
$script:Mode = "existing"
$script:FieldListCount = 0
$script:Calls.Clear()
& $bootstrapPath -Owner "blvxx" -Title "Blvxx Engineering Board"

$secondCalls = @($script:Calls)
Assert-Check (-not ($secondCalls -match "^project create ")) "rerun must reuse the existing board"
Assert-Check (@($secondCalls | Where-Object { $_ -match "^project field-create " }).Count -eq 0) "rerun must not recreate existing fields"
Assert-Check (@($secondCalls | Where-Object { $_ -match "^project link " }).Count -eq 2) "rerun should re-check only the public repository links"

Write-Host "Board bootstrap tests passed: create, field setup, public-only linking and idempotent rerun."
