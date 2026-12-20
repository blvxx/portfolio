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
    @{ Labels = @(@{ name = "type:research" }); Expected = "Research"; Conflict = $false },
    @{ Labels = @(@{ name = "type:qa" }); Expected = "QA"; Conflict = $false },
    @{ Labels = @(@{ name = "research" }, @{ name = "qa" }); Expected = $null; Conflict = $false },
    @{ Labels = @(@{ name = "bug" }, @{ name = "enhancement" }); Expected = $null; Conflict = $false },
    @{ Labels = @(@{ name = "type:research" }, @{ name = "type:qa" }); Expected = $null; Conflict = $true },
    @{ Labels = @(@{ name = "type:bug" }, @{ name = "type:feature" }); Expected = $null; Conflict = $true },
    @{ Labels = @("type:tech-debt"); Expected = "Tech Debt"; Conflict = $false }
)

foreach ($case in $kindCases) {
    $result = Get-BoardWorkItemKindFromLabels -Labels $case.Labels
    Assert-Check ($result.WorkItemKind -eq $case.Expected) "Work item kind mapping returned an unexpected value"
    Assert-Check ($result.Conflict -eq $case.Conflict) "Work item kind conflict state is incorrect"
}

Write-Host "Project priority and Work item kind mapping tests passed."


$automaticCases = @(
    @{ Title = "Production outage: data loss in order processing"; Body = ""; Labels = @(); Expected = @("priority:p0") },
    @{ Title = "Urgent: major regression blocks release"; Body = ""; Labels = @(); Expected = @("priority:p1", "type:bug") },
    @{ Title = "Idea: optional dashboard polish"; Body = ""; Labels = @(); Expected = @("priority:p3") },
    @{ Title = "Fix report export crash"; Body = "The report export crashes for users."; Labels = @(@{ name = "bug" }); Expected = @("priority:p2", "type:bug") },
    @{ Title = "feat: add CSV catalog validation"; Body = ""; Labels = @(); Expected = @("priority:p2", "type:feature") },
    @{ Title = "docs: update the setup guide"; Body = ""; Labels = @(); Expected = @("priority:p2", "type:documentation") },
    @{ Title = "ci: automate the scheduled validation workflow"; Body = ""; Labels = @(); Expected = @("priority:p2", "type:automation") },
    @{ Title = "Refactor dependency handling"; Body = ""; Labels = @(); Expected = @("priority:p2", "type:tech-debt") },
    @{ Title = "Gate 1: run independent HookStorm user validation"; Body = ""; Labels = @(); Expected = @("priority:p2", "type:research") },
    @{ Title = "Phase 2: complete manual first-run browser and accessibility acceptance"; Body = ""; Labels = @(); Expected = @("priority:p2", "type:qa") },
    @{ Title = "Subscriptions: confirm seller eligibility and select billing provider"; Body = ""; Labels = @(); Expected = @("priority:p2", "type:research") },
    @{ Title = "Review acceptance checklist"; Body = "Manual verification is required."; Labels = @(); Expected = @("priority:p2") },
    @{ Title = "Ordinary task"; Body = ""; Labels = @(@{ name = "priority:p1" }, @{ name = "type:feature" }); Expected = @() },
    @{ Title = "Conflicted item"; Body = ""; Labels = @(@{ name = "priority:p1" }, @{ name = "priority:p2" }, @{ name = "type:bug" }, @{ name = "type:feature" }); Expected = @() }
)

$russianPilotWord = -join @([char]0x043F, [char]0x0438, [char]0x043B, [char]0x043E, [char]0x0442)
$russianPilotTitle = "Recruit " + $russianPilotWord + "nye teams"
$automaticCases += @{
    Title = $russianPilotTitle
    Body = ""
    Labels = @()
    Expected = @("priority:p2", "type:research")
}

foreach ($case in $automaticCases) {
    $result = Get-AutomaticBoardLabels -Title $case.Title -Body $case.Body -Labels $case.Labels
    $actual = @($result.Labels | Sort-Object)
    $expected = @($case.Expected | Sort-Object)
    Assert-Check (($actual -join "|") -eq ($expected -join "|")) "automatic classification returned unexpected labels for '$($case.Title)'"
}

Write-Host "Automatic title/body classifier tests passed: urgency defaults, explicit critical signals, type confidence and preservation of existing/conflicting labels."
