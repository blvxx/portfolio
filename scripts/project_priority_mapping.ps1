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
