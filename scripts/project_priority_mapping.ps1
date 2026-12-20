# Blvxx-Project-Sync-Version: 2026.12.20.6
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
        "type:research" = "Research"
        "type:qa" = "QA"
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
            "research" = 0
            "qa" = 0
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
        if ($titleText -match "(?i)^\s*(?:research|study|spike)(?:\([^)]*\))?\s*:") {
            $kindScores["research"] = 5
        }
        if ($titleText -match "(?i)^\s*(?:qa|test|testing)(?:\([^)]*\))?\s*:") {
            $kindScores["qa"] = 5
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
        if ($kindScores["research"] -eq 0 -and $titleText -match "(?i)\b(research|spike|study|experiment|pilot|user validation|user research|customer discovery|user interview|market validation|seller eligibility|billing provider|payment provider|pilot team)\b|\u043F\u0438\u043B\u043E\u0442|\u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432|\u0433\u0438\u043F\u043E\u0442\u0435\u0437|\u0438\u043D\u0442\u0435\u0440\u0432\u044C\u044E|\u0432\u0430\u043B\u0438\u0434\u0430\u0446\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B") {
            $kindScores["research"] = 4
        }
        if ($kindScores["qa"] -eq 0 -and $titleText -match "(?i)\b(qa|quality assurance|manual acceptance|browser acceptance|accessibility acceptance|screen reader|cross-browser|regression test|manual test|test plan)\b|manual.*acceptance|accessibility.*acceptance|\u0440\u0443\u0447\u043D.*\u0442\u0435\u0441\u0442|\u0440\u0443\u0447\u043D.*\u043F\u0440\u0438\u0435\u043C|\u043F\u0440\u0438\u0435\u043C\u043A|\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442|\u0441\u043A\u0440\u0438\u043D\u0440\u0438\u0434\u0435\u0440|\u0440\u0435\u0433\u0440\u0435\u0441\u0441.*\u0442\u0435\u0441\u0442") {
            $kindScores["qa"] = 4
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
        if ($kindScores["research"] -eq 0 -and $bodyText -match "(?i)\b(hypothesis|interview guide|pilot recruitment|customer discovery|market research|seller eligibility|billing provider)\b|\u0433\u0438\u043F\u043E\u0442\u0435\u0437|\u0438\u043D\u0442\u0435\u0440\u0432\u044C\u044E|\u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432") {
            $kindScores["research"] = 2
        }
        if ($kindScores["qa"] -eq 0 -and $bodyText -match "(?i)\b(manual browser|accessibility acceptance|keyboard acceptance|screen reader|regression checklist)\b|\u0440\u0443\u0447\u043D\u043E\u0435 \u0442\u0435\u0441\u0442|\u043F\u0440\u0438\u0435\u043C\u043A\u0430|\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442") {
            $kindScores["qa"] = 2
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


function Ensure-BoardWorkItemKindOptions {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory = $true)]
        [object]$Field,
        [switch]$DryRun
    )

    if ([string]$Field.name -ne "Work item kind") {
        throw "Expected the Work item kind single-select field."
    }

    $legacyNames = @("Feature", "Bug", "Tech Debt", "Documentation", "Automation")
    $newDefinitions = @(
        [pscustomobject]@{ Name = "Research"; Color = "BLUE"; Description = "Research, discovery, validation and pilot learning." },
        [pscustomobject]@{ Name = "QA"; Color = "PURPLE"; Description = "Quality assurance, manual acceptance and accessibility testing." }
    )
    $expectedNames = @($legacyNames + @($newDefinitions | ForEach-Object { $_.Name }))
    $existingOptions = @($Field.options)
    $existingNames = @($existingOptions | ForEach-Object { [string]$_.name })

    $missingLegacy = @($legacyNames | Where-Object { $existingNames -notcontains $_ })
    if ($missingLegacy.Count -gt 0) {
        throw "Work item kind field is missing established options: $($missingLegacy -join ', '). No field options were changed."
    }

    $missingNew = @($newDefinitions | Where-Object { $existingNames -notcontains $_.Name })
    if ($missingNew.Count -eq 0) {
        return [pscustomobject]@{ Options = $existingOptions; Added = @(); WouldAdd = @(); Changed = $false }
    }

    $previewOptions = [System.Collections.Generic.List[object]]::new()
    foreach ($option in $existingOptions) { $previewOptions.Add($option) }
    foreach ($definition in $missingNew) {
        $previewOptions.Add([pscustomobject]@{
            name = $definition.Name
            color = $definition.Color
            description = $definition.Description
        })
    }

    if ($DryRun) {
        return [pscustomobject]@{
            Options = @($previewOptions.ToArray())
            Added = @()
            WouldAdd = @($missingNew | ForEach-Object { $_.Name })
            Changed = $false
        }
    }

    $fieldId = [string]$Field.id
    if ([string]::IsNullOrWhiteSpace($fieldId)) {
        throw "Work item kind field has no GraphQL field ID. No field options were changed."
    }

    $optionInputs = [System.Collections.Generic.List[object]]::new()
    foreach ($option in $existingOptions) {
        $optionId = [string]$option.id
        if ([string]::IsNullOrWhiteSpace($optionId)) {
            throw "Existing Work item kind option '$($option.name)' has no ID. Refusing to replace options because existing selections could be lost."
        }
        $color = [string]$option.color
        if ($color -notin @("BLUE", "GRAY", "GREEN", "ORANGE", "PINK", "PURPLE", "RED", "YELLOW")) { $color = "GRAY" }
        $description = [string]$option.description
        if ($null -eq $option.description) { $description = "" }
        $optionInputs.Add([pscustomobject]@{
            id = $optionId
            name = [string]$option.name
            color = $color
            description = $description
        })
    }

    foreach ($definition in $missingNew) {
        $optionInputs.Add([pscustomobject]@{
            name = $definition.Name
            color = $definition.Color
            description = $definition.Description
        })
    }

    $query = 'mutation($fieldId: ID!, $options: [ProjectV2SingleSelectFieldOptionInput!]!) { updateProjectV2Field(input: {fieldId: $fieldId, singleSelectOptions: $options}) { projectV2Field { ... on ProjectV2SingleSelectField { id name options { id name color description } } } } }'
    $payload = @{ query = $query; variables = @{ fieldId = $fieldId; options = @($optionInputs.ToArray()) } }
    $payloadJson = ConvertTo-Json -InputObject $payload -Depth 12 -Compress
    $payloadPath = Join-Path ([System.IO.Path]::GetTempPath()) ("blvxx-project-field-options-" + [guid]::NewGuid().ToString("N") + ".json")
    $utf8NoBom = [System.Text.UTF8Encoding]::new($false)

    try {
        [System.IO.File]::WriteAllText($payloadPath, $payloadJson, $utf8NoBom)
        $output = & gh api graphql --method POST --input $payloadPath 2>&1
        $exitCode = $LASTEXITCODE
        if ($exitCode -ne 0) {
            $detail = ($output | Out-String).Trim()
            throw "GitHub GraphQL could not extend Work item kind options. $detail"
        }
        $responseJson = ($output | Out-String).Trim()
        if ([string]::IsNullOrWhiteSpace($responseJson)) {
            throw "GitHub GraphQL returned an empty response while extending Work item kind options."
        }
        $response = ConvertFrom-Json -InputObject $responseJson
        if ($response.PSObject.Properties.Name -contains "errors" -and @($response.errors).Count -gt 0) {
            $errorText = @($response.errors | ForEach-Object { [string]$_.message }) -join "; "
            throw "GitHub GraphQL rejected the Work item kind update: $errorText"
        }
        $updatedField = $response.data.updateProjectV2Field.projectV2Field
        if ($null -eq $updatedField -or [string]$updatedField.id -ne $fieldId) {
            throw "GitHub GraphQL did not return the updated Work item kind field."
        }
        $updatedOptions = @($updatedField.options)
        foreach ($oldOption in $existingOptions) {
            $retained = $updatedOptions | Where-Object { $_.name -eq $oldOption.name } | Select-Object -First 1
            if ($null -eq $retained -or [string]$retained.id -ne [string]$oldOption.id) {
                throw "GitHub did not preserve the existing option ID for '$($oldOption.name)'. Review Project field values before continuing."
            }
        }
        $updatedNames = @($updatedOptions | ForEach-Object { [string]$_.name })
        $stillMissing = @($expectedNames | Where-Object { $updatedNames -notcontains $_ })
        if ($stillMissing.Count -gt 0) {
            throw "Work item kind update completed without required options: $($stillMissing -join ', ')."
        }
        return [pscustomobject]@{
            Options = $updatedOptions
            Added = @($missingNew | ForEach-Object { $_.Name })
            WouldAdd = @()
            Changed = $true
        }
    }
    finally {
        Remove-Item -LiteralPath $payloadPath -Force -ErrorAction SilentlyContinue
    }
}
