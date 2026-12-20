# Blvxx-Project-Sync-Version: 2026.12.20.3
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


function Get-AutomaticBoardLabels {
    [CmdletBinding()]
    param(
        [AllowNull()]
        [string]$Title,
        [AllowNull()]
        [string]$Body,
        [AllowNull()]
        [object[]]$Labels
    )

    $suggestedLabels = [System.Collections.Generic.List[string]]::new()
    $priorityMapping = Get-BoardPriorityFromLabels -Labels $Labels

    # Preserve every existing explicit priority label, including conflicts.
    if (-not $priorityMapping.Conflict -and $null -eq $priorityMapping.Priority) {
        $priorityText = [string]$Title + [Environment]::NewLine + [string]$Body
        if ($priorityText -match "(?i)production outage|service-wide outage|data loss|security incident|critical vulnerability|credential leak|release blocker") {
            $suggestedLabels.Add("priority:p0")
        }
        elseif ($priorityText -match "(?i)urgent|high severity|major regression|blocking release|blocks release|release is blocked|cannot start|can't start|service unavailable|production is broken") {
            $suggestedLabels.Add("priority:p1")
        }
        elseif ($Title -match "(?i)\b(idea|nice-to-have|optional|polish|backlog|someday)\b") {
            $suggestedLabels.Add("priority:p3")
        }
        else {
            # P2 is the safe default for ordinary work without explicit urgency signals.
            $suggestedLabels.Add("priority:p2")
        }
    }

    $kindMapping = Get-BoardWorkItemKindFromLabels -Labels $Labels

    # Do not infer a type when a valid type label already exists or labels conflict.
    if (-not $kindMapping.Conflict -and $null -eq $kindMapping.WorkItemKind) {
        $titleText = [string]$Title
        $kindScores = @{
            "bug" = 0
            "feature" = 0
            "tech-debt" = 0
            "documentation" = 0
            "automation" = 0
        }

        if ($titleText -match "(?i)^\s*(?:fix|bug|hotfix)(?:\([^)]*\))?\s*:") {
            $kindScores["bug"] = 5
        }
        if ($titleText -match "(?i)^\s*(?:feat|feature)(?:\([^)]*\))?\s*:") {
            $kindScores["feature"] = 5
        }
        if ($titleText -match "(?i)^\s*(?:docs?|documentation)(?:\([^)]*\))?\s*:") {
            $kindScores["documentation"] = 5
        }
        if ($titleText -match "(?i)^\s*(?:ci|automation|workflow)(?:\([^)]*\))?\s*:") {
            $kindScores["automation"] = 5
        }
        if ($titleText -match "(?i)^\s*(?:chore|refactor|deps|maintenance)(?:\([^)]*\))?\s*:") {
            $kindScores["tech-debt"] = 4
        }

        if ($kindScores["bug"] -eq 0 -and $titleText -match "(?i)\b(bug|crash|regression|broken|error|failure)\b") {
            $kindScores["bug"] = 3
        }
        if ($kindScores["automation"] -eq 0 -and $titleText -match "(?i)\b(automation|automate|ci/cd|workflow|scheduled|synchroni[sz]ation|sync|pipeline|runner|bot)\b") {
            $kindScores["automation"] = 3
        }
        if ($kindScores["documentation"] -eq 0 -and $titleText -match "(?i)\b(documentation|docs|readme|guide)\b") {
            $kindScores["documentation"] = 3
        }
        if ($kindScores["tech-debt"] -eq 0 -and $titleText -match "(?i)\b(refactor|cleanup|maintenance|dependency|dependencies|packaging|licensing|technical debt)\b") {
            $kindScores["tech-debt"] = 3
        }
        if ($kindScores["feature"] -eq 0 -and $titleText -match "(?i)\b(feature|add|implement|introduce|support|build|create|design)\b") {
            $kindScores["feature"] = 3
        }

        # A body-only signal is deliberately weaker than a title signal.
        $bodyText = [string]$Body
        if ($kindScores["bug"] -eq 0 -and $bodyText -match "(?i)\b(crash|regression|broken behavior|incorrect result)\b") {
            $kindScores["bug"] = 1
        }
        if ($kindScores["automation"] -eq 0 -and $bodyText -match "(?i)\b(automation|scheduled workflow|ci/cd pipeline)\b") {
            $kindScores["automation"] = 1
        }
        if ($kindScores["documentation"] -eq 0 -and $bodyText -match "(?i)\b(documentation-only|docs-only|update the readme)\b") {
            $kindScores["documentation"] = 1
        }
        if ($kindScores["tech-debt"] -eq 0 -and $bodyText -match "(?i)\b(refactor|dependency maintenance|packaging audit)\b") {
            $kindScores["tech-debt"] = 1
        }
        if ($kindScores["feature"] -eq 0 -and $bodyText -match "(?i)\b(new capability|new feature|new workflow)\b") {
            $kindScores["feature"] = 1
        }

        $maxScore = ($kindScores.Values | Measure-Object -Maximum).Maximum
        if ($maxScore -ge 3) {
            $topKinds = @(
                $kindScores.GetEnumerator() |
                    Where-Object { $_.Value -eq $maxScore } |
                    ForEach-Object { $_.Key }
            )
            if ($topKinds.Count -eq 1) {
                $suggestedLabels.Add("type:$($topKinds[0])")
            }
        }
    }

    return [pscustomobject]@{
        Labels = @($suggestedLabels)
    }
}
