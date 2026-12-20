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
        if ($label.PSObject.Properties.Name -contains "name") {
            $labelNames += ([string]$label.name).Trim().ToLowerInvariant()
        }
    }

    $matches = @(
        $labelNames |
            Where-Object { $_ -match "^priority:p[0-3]$" } |
            Select-Object -Unique
    )

    if ($matches.Count -eq 0) {
        return [pscustomobject]@{
            Priority = $null
            Conflict = $false
        }
    }

    if ($matches.Count -gt 1) {
        return [pscustomobject]@{
            Priority = $null
            Conflict = $true
        }
    }

    return [pscustomobject]@{
        Priority = $matches[0].Substring("priority:".Length).ToUpperInvariant()
        Conflict = $false
    }
}
