# Blvxx-Project-Sync-Version: 2026.12.20.1
function Get-BoardPriorityFromLabels {
    [CmdletBinding()]
    param(
        [AllowNull()]
        [object[]]$Labels
    )

    $labelNames = @()
    foreach ($label in @($Labels)) {
        if ($null -eq $label) {
            continue
        }
        if ($label -is [string]) {
            $labelNames += $label.Trim().ToLowerInvariant()
            continue
        }
        if ($label -is [System.Collections.IDictionary]) {
            if ($label.Contains("name")) {
                $labelNames += ([string]$label["name"]).Trim().ToLowerInvariant()
            }
            continue
        }
        if ($label.PSObject.Properties.Name -contains "name") {
            $labelNames += ([string]$label.name).Trim().ToLowerInvariant()
        }
    }

    $matchedPriorityLabels = @(
        $labelNames |
            Where-Object { $_ -match "^priority:p[0-3]$" } |
            Select-Object -Unique
    )

    if ($matchedPriorityLabels.Count -eq 0) {
        return [pscustomobject]@{
            Priority = $null
            Conflict = $false
        }
    }

    if ($matchedPriorityLabels.Count -gt 1) {
        return [pscustomobject]@{
            Priority = $null
            Conflict = $true
        }
    }

    return [pscustomobject]@{
        Priority = $matchedPriorityLabels[0].Substring("priority:".Length).ToUpperInvariant()
        Conflict = $false
    }
}


function Get-BoardWorkItemKindFromLabels {
    [CmdletBinding()]
    param(
        [AllowNull()]
        [object[]]$Labels
    )

    $labelNames = @()
    foreach ($label in @($Labels)) {
        if ($null -eq $label) {
            continue
        }
        if ($label -is [string]) {
            $labelNames += $label.Trim().ToLowerInvariant()
            continue
        }
        if ($label -is [System.Collections.IDictionary]) {
            if ($label.Contains("name")) {
                $labelNames += ([string]$label["name"]).Trim().ToLowerInvariant()
            }
            continue
        }
        if ($label.PSObject.Properties.Name -contains "name") {
            $labelNames += ([string]$label.name).Trim().ToLowerInvariant()
        }
    }

    $kindMap = @{
        "type:bug" = "Bug"
        "type:feature" = "Feature"
        "type:tech-debt" = "Tech Debt"
        "type:documentation" = "Documentation"
        "type:automation" = "Automation"
    }

    $matchedKinds = @(
        $labelNames |
            Where-Object { $kindMap.ContainsKey($_) } |
            Select-Object -Unique
    )

    if ($matchedKinds.Count -eq 0) {
        return [pscustomobject]@{
            WorkItemKind = $null
            Conflict = $false
        }
    }

    if ($matchedKinds.Count -gt 1) {
        return [pscustomobject]@{
            WorkItemKind = $null
            Conflict = $true
        }
    }

    return [pscustomobject]@{
        WorkItemKind = $kindMap[$matchedKinds[0]]
        Conflict = $false
    }
}
