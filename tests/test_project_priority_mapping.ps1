$ErrorActionPreference = "Stop"
. (Join-Path $PSScriptRoot "..\scripts\project_priority_mapping.ps1")

function Assert-Check {
    param([object]$Condition, [string]$Message)
    if (-not [bool]$Condition) {
        throw "Assertion failed: $Message"
    }
}

$cases = @(
    @{ Labels = @(@{ name = "priority:p0" }); Expected = "P0"; Conflict = $false },
    @{ Labels = @(@{ name = "priority:p1" }); Expected = "P1"; Conflict = $false },
    @{ Labels = @(@{ name = "priority:p2" }); Expected = "P2"; Conflict = $false },
    @{ Labels = @(@{ name = "priority:p3" }); Expected = "P3"; Conflict = $false },
    @{ Labels = @(@{ name = "bug" }, @{ name = "documentation" }); Expected = $null; Conflict = $false },
    @{ Labels = @(@{ name = "priority:p1" }, @{ name = "priority:p2" }); Expected = $null; Conflict = $true },
    @{ Labels = @("priority:p3"); Expected = "P3"; Conflict = $false }
)

foreach ($case in $cases) {
    $result = Get-BoardPriorityFromLabels -Labels $case.Labels
    Assert-Check ($result.Priority -eq $case.Expected) "priority mapping returned an unexpected value"
    Assert-Check ($result.Conflict -eq $case.Conflict) "priority conflict state is incorrect"
}

$kindCases = @(
    @{ Labels = @(@{ name = "type:bug" }); Expected = "Bug"; Conflict = $false },
    @{ Labels = @(@{ name = "type:feature" }); Expected = "Feature"; Conflict = $false },
    @{ Labels = @(@{ name = "type:tech-debt" }); Expected = "Tech Debt"; Conflict = $false },
    @{ Labels = @(@{ name = "type:documentation" }); Expected = "Documentation"; Conflict = $false },
    @{ Labels = @(@{ name = "type:automation" }); Expected = "Automation"; Conflict = $false },
    @{ Labels = @(@{ name = "bug" }, @{ name = "enhancement" }); Expected = $null; Conflict = $false },
    @{ Labels = @(@{ name = "type:bug" }, @{ name = "type:feature" }); Expected = $null; Conflict = $true },
    @{ Labels = @("type:tech-debt"); Expected = "Tech Debt"; Conflict = $false }
)

foreach ($case in $kindCases) {
    $result = Get-BoardWorkItemKindFromLabels -Labels $case.Labels
    Assert-Check ($result.WorkItemKind -eq $case.Expected) "Work item kind mapping returned an unexpected value"
    Assert-Check ($result.Conflict -eq $case.Conflict) "Work item kind conflict state is incorrect"
}

Write-Host "Project priority and Work item kind mapping tests passed."
