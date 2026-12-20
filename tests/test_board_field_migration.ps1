$ErrorActionPreference = "Stop"
. (Join-Path $PSScriptRoot "..\scripts\project_priority_mapping.ps1")

$global:MigrationCalls = 0
$global:MigrationOptions = @()
function gh {
    $arguments = @($args)
    $global:LASTEXITCODE = 0
    if ($arguments.Count -lt 3 -or $arguments[0] -ne "api" -or $arguments[1] -ne "graphql") {
        throw "Unexpected gh command in field migration test: $($arguments -join ' ')"
    }
    $methodIndex = [Array]::IndexOf($arguments, "--method")
    if ($methodIndex -lt 0 -or $arguments[$methodIndex + 1] -ne "POST") {
        throw "GraphQL option migration must explicitly use POST."
    }
    $inputIndex = [Array]::IndexOf($arguments, "--input")
    if ($inputIndex -lt 0 -or ($inputIndex + 1) -ge $arguments.Count) {
        throw "GraphQL migration must provide a JSON body through --input."
    }
    $payload = Get-Content -LiteralPath $arguments[$inputIndex + 1] -Raw | ConvertFrom-Json
    if ([string]$payload.variables.fieldId -ne "field-work-item-kind") {
        throw "Unexpected field ID in GraphQL mutation."
    }
    $submitted = @($payload.variables.options)
    if ($submitted.Count -ne 7) {
        throw "Expected all seven options in the replacement payload; received $($submitted.Count)."
    }
    $expectedIds = @{
        Feature = "option-feature"
        Bug = "option-bug"
        "Tech Debt" = "option-tech-debt"
        Documentation = "option-documentation"
        Automation = "option-automation"
    }
    foreach ($option in $submitted) {
        if ($expectedIds.ContainsKey([string]$option.name)) {
            if ([string]$option.id -ne $expectedIds[[string]$option.name]) {
                throw "Existing ID for '$($option.name)' was not preserved."
            }
        }
        elseif ([string]::IsNullOrWhiteSpace([string]$option.id) -and $option.name -notin @("Research", "QA")) {
            throw "Unexpected option without an existing ID: $($option.name)"
        }
    }
    $returned = [System.Collections.Generic.List[object]]::new()
    foreach ($option in $submitted) {
        $id = [string]$option.id
        if ([string]::IsNullOrWhiteSpace($id)) {
            $id = if ($option.name -eq "Research") { "option-research" } else { "option-qa" }
        }
        $returned.Add([pscustomobject]@{
            id = $id
            name = [string]$option.name
            color = [string]$option.color
            description = [string]$option.description
        })
    }
    $global:MigrationOptions = @($returned.ToArray())
    $global:MigrationCalls++
    $response = @{ data = @{ updateProjectV2Field = @{ projectV2Field = @{
        id = "field-work-item-kind"
        name = "Work item kind"
        options = $global:MigrationOptions
    } } } }
    Write-Output (ConvertTo-Json -InputObject $response -Depth 10 -Compress)
}

$legacyOptions = @(
    @{ id = "option-feature"; name = "Feature"; color = "BLUE"; description = "Feature work." },
    @{ id = "option-bug"; name = "Bug"; color = "RED"; description = "Defects." },
    @{ id = "option-tech-debt"; name = "Tech Debt"; color = "PURPLE"; description = "Maintenance." },
    @{ id = "option-documentation"; name = "Documentation"; color = "BLUE"; description = "Docs." },
    @{ id = "option-automation"; name = "Automation"; color = "GREEN"; description = "Automation." }
)
$legacyField = [pscustomobject]@{ id = "field-work-item-kind"; name = "Work item kind"; options = $legacyOptions }

$preview = Ensure-BoardWorkItemKindOptions -Field $legacyField -DryRun
if ($preview.WouldAdd.Count -ne 2 -or $global:MigrationCalls -ne 0) {
    throw "DryRun must preview Research/QA without sending a GraphQL mutation."
}
if (@($preview.Options | ForEach-Object { $_.name }).Count -ne 7) {
    throw "DryRun preview should show all seven options."
}

$result = Ensure-BoardWorkItemKindOptions -Field $legacyField
if (-not $result.Changed -or $result.Added.Count -ne 2 -or $global:MigrationCalls -ne 1) {
    throw "The field should be extended exactly once."
}
foreach ($oldOption in $legacyOptions) {
    $retained = $result.Options | Where-Object { $_.name -eq $oldOption.name } | Select-Object -First 1
    if ($null -eq $retained -or $retained.id -ne $oldOption.id) {
        throw "Existing option ID was not preserved for '$($oldOption.name)'."
    }
}
if ($result.Options.Count -ne 7) { throw "The migrated field should contain seven options." }

$repeat = Ensure-BoardWorkItemKindOptions -Field ([pscustomobject]@{
    id = "field-work-item-kind"; name = "Work item kind"; options = $result.Options
})
if ($repeat.Changed -or $repeat.Added.Count -ne 0 -or $global:MigrationCalls -ne 1) {
    throw "Running the migration twice should be a no-op."
}

$unsafeOptions = @($legacyOptions | ForEach-Object {
    [pscustomobject]@{ id = ""; name = $_.name; color = $_.color; description = $_.description }
})
$unsafeCaught = $false
try {
    Ensure-BoardWorkItemKindOptions -Field ([pscustomobject]@{
        id = "field-work-item-kind"; name = "Work item kind"; options = $unsafeOptions
    })
}
catch { $unsafeCaught = $true }
if (-not $unsafeCaught -or $global:MigrationCalls -ne 1) {
    throw "Migration must fail closed when existing option IDs are unavailable."
}
Write-Host "Board field migration tests passed: read-only preview, ID preservation, read-back validation, idempotency and fail-closed behavior."
