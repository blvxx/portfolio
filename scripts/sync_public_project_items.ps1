# Blvxx-Project-Sync-Version: 2026.12.20.6
[CmdletBinding()]
param(
    [string]$Owner = "blvxx",
    [int]$ProjectNumber = 2,
    [switch]$DryRun,
    [string]$LogPath
)

$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($LogPath)) {
    $baseDirectory = if ($env:LOCALAPPDATA) { $env:LOCALAPPDATA } else { $env:TEMP }
    $LogPath = Join-Path $baseDirectory "BlvxxEngineeringBoardSync\sync.log"
}

$logDirectory = Split-Path -Parent $LogPath
if ($logDirectory -and -not (Test-Path -LiteralPath $logDirectory)) {
    New-Item -ItemType Directory -Path $logDirectory -Force | Out-Null
}
$statePath = Join-Path $logDirectory "priority-state.json"
$workItemKindStatePath = Join-Path $logDirectory "work-item-kind-state.json"

. (Join-Path $PSScriptRoot "project_priority_mapping.ps1")

$script:AddedCount = 0
$script:PriorityUpdateCount = 0
$script:WorkItemKindUpdateCount = 0
$script:ConflictCount = 0
$script:WorkItemKindConflictCount = 0
$script:AutomaticLabelCount = 0
$script:AlreadyLinkedCount = 0
$script:PriorityState = @{}
$script:WorkItemKindState = @{}

if (Test-Path -LiteralPath $statePath -PathType Leaf) {
    $stateText = Get-Content -LiteralPath $statePath -Raw
    if (-not [string]::IsNullOrWhiteSpace($stateText)) {
        $stateObject = ConvertFrom-Json -InputObject $stateText
        foreach ($property in $stateObject.PSObject.Properties) {
            $script:PriorityState[$property.Name] = [string]$property.Value
        }
    }
}

$priorityLabels = @(
    [pscustomobject]@{ Name = "priority:p0"; Color = "B60205"; Description = "Critical priority: production outage, data loss, security incident or release blocker." },
    [pscustomobject]@{ Name = "priority:p1"; Color = "D93F0B"; Description = "High priority: major functional failure or urgent work with a near-term impact." },
    [pscustomobject]@{ Name = "priority:p2"; Color = "FBCA04"; Description = "Normal priority: standard planned work, improvements and non-urgent defects." },
    [pscustomobject]@{ Name = "priority:p3"; Color = "0E8A16"; Description = "Low priority: minor polish, optional improvements and backlog ideas." }
)

$workItemKindLabels = @(
    [pscustomobject]@{ Name = "type:bug"; Color = "D73A4A"; Description = "Work item kind: Bug." },
    [pscustomobject]@{ Name = "type:feature"; Color = "A2EEEF"; Description = "Work item kind: Feature." },
    [pscustomobject]@{ Name = "type:tech-debt"; Color = "5319E7"; Description = "Work item kind: Tech Debt." },
    [pscustomobject]@{ Name = "type:documentation"; Color = "0075CA"; Description = "Work item kind: Documentation." },
    [pscustomobject]@{ Name = "type:automation"; Color = "1D76DB"; Description = "Work item kind: Automation." },
    [pscustomobject]@{ Name = "type:research"; Color = "0E8A16"; Description = "Work item kind: Research." },
    [pscustomobject]@{ Name = "type:qa"; Color = "5319E7"; Description = "Work item kind: QA." }
)

if (Test-Path -LiteralPath $workItemKindStatePath -PathType Leaf) {
    $kindStateText = Get-Content -LiteralPath $workItemKindStatePath -Raw
    if (-not [string]::IsNullOrWhiteSpace($kindStateText)) {
        $kindStateObject = ConvertFrom-Json -InputObject $kindStateText
        foreach ($property in $kindStateObject.PSObject.Properties) {
            $script:WorkItemKindState[$property.Name] = [string]$property.Value
        }
    }
}

function Write-Log {
    param([string]$Message)
    $line = "[{0}] {1}" -f (Get-Date).ToString("yyyy-MM-dd HH:mm:ss"), $Message
    Write-Host $line
    Add-Content -LiteralPath $LogPath -Value $line -Encoding UTF8
}

function Invoke-GhLines {
    param(
        [string[]]$Arguments,
        [string]$FailureMessage
    )

    $originalConsoleOutputEncoding = [Console]::OutputEncoding
    try {
        # Windows PowerShell 5.1 otherwise decodes UTF-8 output from gh using the
        # active OEM code page. Russian issue titles then become mojibake and the
        # multilingual classifier silently misses them. Restore the host setting
        # immediately after each native invocation.
        if ($PSVersionTable.PSVersion.Major -lt 6) {
            [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
        }
        $output = & gh @Arguments 2>&1
        $exitCode = $LASTEXITCODE
    }
    finally {
        if ($PSVersionTable.PSVersion.Major -lt 6) {
            [Console]::OutputEncoding = $originalConsoleOutputEncoding
        }
    }
    if ($exitCode -ne 0) {
        $detail = ($output | Out-String).Trim()
        if ($detail) {
            throw ($FailureMessage + [Environment]::NewLine + $detail)
        }
        throw $FailureMessage
    }

    $lines = @(
        $output |
            ForEach-Object { "$_".Trim() } |
            Where-Object { -not [string]::IsNullOrWhiteSpace($_) }
    )
    return $lines
}

function Invoke-GhJson {
    param(
        [string[]]$Arguments,
        [string]$FailureMessage
    )

    $lines = @(Invoke-GhLines -Arguments $Arguments -FailureMessage $FailureMessage)
    $jsonText = $lines -join [Environment]::NewLine
    if ([string]::IsNullOrWhiteSpace($jsonText)) {
        return @()
    }
    $parsed = ConvertFrom-Json -InputObject $jsonText
    return @($parsed)
}

function Save-FieldState {
    param(
        [string]$Path,
        [hashtable]$State
    )
    $temporaryPath = "$Path.tmp"
    $json = ConvertTo-Json -InputObject $State -Depth 5
    Set-Content -LiteralPath $temporaryPath -Value $json -Encoding UTF8
    Move-Item -LiteralPath $temporaryPath -Destination $Path -Force
}

function Ensure-CanonicalLabels {
    param([string]$RepositoryName)

    $existingNames = @(
        Invoke-GhLines -Arguments @(
            "api", "--paginate", "repos/$Owner/$RepositoryName/labels", "--jq", ".[].name"
        ) -FailureMessage "Could not read labels for $Owner/$RepositoryName."
    )
    $knownLabels = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
    foreach ($name in $existingNames) {
        [void]$knownLabels.Add($name)
    }

    foreach ($definition in ($priorityLabels + $workItemKindLabels)) {
        if ($knownLabels.Contains($definition.Name)) {
            continue
        }

        Invoke-GhLines -Arguments @(
            "api",
            "repos/$Owner/$RepositoryName/labels",
            "--method", "POST",
            "-f", "name=$($definition.Name)",
            "-f", "color=$($definition.Color)",
            "-f", "description=$($definition.Description)"
        ) -FailureMessage "Could not create label $($definition.Name) in $Owner/$RepositoryName." | Out-Null

        [void]$knownLabels.Add($definition.Name)
        Write-Log "Created label $($definition.Name) in $Owner/$RepositoryName"
    }
}

function Set-ProjectFieldValue {
    param(
        [string]$Url,
        [string]$FieldName,
        [string]$Value,
        [hashtable]$State,
        [string]$StatePath
    )

    $previousValue = $null
    if ($State.ContainsKey($Url)) {
        $previousValue = [string]$State[$Url]
    }

    if ($previousValue -eq $Value) {
        return
    }

    if ($DryRun) {
        Write-Log ("DRY RUN - would set {0}={1}: {2}" -f $FieldName, $Value, $Url)
        return
    }

    Invoke-GhLines -Arguments @(
        "project", "item-edit", "$ProjectNumber",
        "--owner", $Owner,
        "--url", $Url,
        "--field", $FieldName,
        "--value", $Value
    ) -FailureMessage "Could not set $FieldName=$Value for $Url." | Out-Null

    $State[$Url] = $Value
    Save-FieldState -Path $StatePath -State $State

    if ($FieldName -eq "Priority") {
        $script:PriorityUpdateCount++
    }
    elseif ($FieldName -eq "Work item kind") {
        $script:WorkItemKindUpdateCount++
    }

    Write-Log ("Set {0}={1}: {2}" -f $FieldName, $Value, $Url)
}

function Add-AutomaticLabels {
    param(
        [pscustomobject]$Candidate
    )

    $suggestion = Get-AutomaticBoardLabels -Title $Candidate.Title -Body $Candidate.Body -Labels $Candidate.Labels
    $labelsToAdd = @($suggestion.Labels)
    if ($labelsToAdd.Count -eq 0) {
        return
    }

    if ($Candidate.Number -le 0 -or [string]::IsNullOrWhiteSpace($Candidate.RepositoryName)) {
        throw "Cannot safely label a candidate without a repository name and issue number: $($Candidate.Url)"
    }

    if ($DryRun) {
        foreach ($labelName in $labelsToAdd) {
            Write-Log ("DRY RUN - would add automatic label {0}: {1}" -f $labelName, $Candidate.Url)
            $Candidate.Labels += [pscustomobject]@{ name = $labelName }
        }
        return
    }

    $apiArguments = @(
        "api",
        "repos/$Owner/$($Candidate.RepositoryName)/issues/$($Candidate.Number)/labels",
        "--method", "POST"
    )
    foreach ($labelName in $labelsToAdd) {
        $apiArguments += @("-f", "labels[]=$labelName")
    }

    Invoke-GhLines -Arguments $apiArguments -FailureMessage "Could not apply automatic labels to $($Candidate.Url)." | Out-Null

    foreach ($labelName in $labelsToAdd) {
        $Candidate.Labels += [pscustomobject]@{ name = $labelName }
        $script:AutomaticLabelCount++
        Write-Log ("Automatically applied {0}: {1}" -f $labelName, $Candidate.Url)
    }
}

function Process-ProjectItem {
    param(
        [string]$Url,
        [object[]]$Labels,
        [string]$Kind,
        [System.Collections.Generic.HashSet[string]]$KnownUrls
    )

    if ([string]::IsNullOrWhiteSpace($Url)) {
        throw "GitHub returned an item without a URL."
    }

    $mapping = Get-BoardPriorityFromLabels -Labels $Labels
    if ($mapping.Conflict) {
        $script:ConflictCount++
        Write-Log "PRIORITY CONFLICT - skipped Priority update for $Url because multiple priority labels are present."
    }

    $kindMapping = Get-BoardWorkItemKindFromLabels -Labels $Labels
    if ($kindMapping.Conflict) {
        $script:WorkItemKindConflictCount++
        Write-Log "TYPE CONFLICT - skipped Work item kind update for $Url because multiple type labels are present."
    }

    if (-not $KnownUrls.Contains($Url)) {
        if ($DryRun) {
            Write-Log ("DRY RUN - would add {0}: {1}" -f $Kind, $Url)
        }
        else {
            Invoke-GhLines -Arguments @(
                "project", "item-add", "$ProjectNumber", "--owner", $Owner, "--url", $Url
            ) -FailureMessage "Could not add $Url to Project #$ProjectNumber." | Out-Null
            [void]$KnownUrls.Add($Url)
            $script:AddedCount++
            Write-Log "Added $Kind to Project #$($ProjectNumber): $Url"
        }
    }
    else {
        $script:AlreadyLinkedCount++
    }

    if ($null -ne $mapping.Priority) {
        Set-ProjectFieldValue -Url $Url -FieldName "Priority" -Value $mapping.Priority -State $script:PriorityState -StatePath $statePath
    }

    if ($null -ne $kindMapping.WorkItemKind) {
        Set-ProjectFieldValue -Url $Url -FieldName "Work item kind" -Value $kindMapping.WorkItemKind -State $script:WorkItemKindState -StatePath $workItemKindStatePath
    }
}

try {
    if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
        throw "GitHub CLI was not found. Install it from https://cli.github.com/."
    }

    Invoke-GhLines -Arguments @("auth", "status", "--hostname", "github.com") -FailureMessage "GitHub CLI is not authenticated. Run gh auth login once." | Out-Null

    $loginLines = @(Invoke-GhLines -Arguments @("api", "user", "--jq", ".login") -FailureMessage "Could not read the authenticated GitHub account.")
    $login = ($loginLines -join "").Trim()
    if ($login -ne $Owner) {
        throw "Authenticated GitHub account is '$login'; expected '$Owner'. No project changes were made."
    }

    $projectTitleLines = @(Invoke-GhLines -Arguments @("project", "view", "$ProjectNumber", "--owner", $Owner, "--format", "json", "--jq", ".title") -FailureMessage "Could not read GitHub Project #$ProjectNumber.")
    $projectTitle = ($projectTitleLines -join "").Trim()
    if ($projectTitle -ne "Blvxx Engineering Board") {
        throw "Project #$ProjectNumber is '$projectTitle', not 'Blvxx Engineering Board'. No project changes were made."
    }

    # Avoid a jq expression with embedded quotes: Windows PowerShell 5.1
    # can strip them when passing native arguments to gh.exe.
    $fieldListLines = @(Invoke-GhLines -Arguments @(
        "project", "field-list", "$ProjectNumber", "--owner", $Owner,
        "--limit", "100", "--format", "json"
    ) -FailureMessage "Could not read the Project field list.")
    $fieldListJson = $fieldListLines -join [Environment]::NewLine
    if ([string]::IsNullOrWhiteSpace($fieldListJson)) {
        throw "GitHub returned an empty Project field-list response. No sync writes were made."
    }

    $fieldListObject = ConvertFrom-Json -InputObject $fieldListJson
    if (-not ($fieldListObject.PSObject.Properties.Name -contains "fields")) {
        throw "GitHub returned an unexpected Project field-list response. No sync writes were made."
    }

    $fieldDefinitions = @($fieldListObject.fields)
    $priorityField = $fieldDefinitions |
        Where-Object { $_.name -eq "Priority" } |
        Select-Object -First 1

    if ($null -eq $priorityField) {
        throw "Project Priority field was not found. No sync writes were made."
    }

    $priorityOptions = @(
        $priorityField.options |
            ForEach-Object { [string]$_.name }
    )
    $expectedOptions = @("P0", "P1", "P2", "P3")
    $missingOptions = @($expectedOptions | Where-Object { $priorityOptions -notcontains $_ })
    if ($missingOptions.Count -gt 0) {
        throw "Project Priority field is missing options: $($missingOptions -join ', '). No sync writes were made."
    }

    $workItemKindField = $fieldDefinitions |
        Where-Object { $_.name -eq "Work item kind" } |
        Select-Object -First 1
    if ($null -eq $workItemKindField) {
        throw "Project Work item kind field was not found. No sync writes were made."
    }

    $existingWorkItemKindOptions = @($workItemKindField.options | ForEach-Object { [string]$_.name })
    $legacyWorkItemKinds = @("Feature", "Bug", "Tech Debt", "Documentation", "Automation")
    $missingLegacyKinds = @($legacyWorkItemKinds | Where-Object { $existingWorkItemKindOptions -notcontains $_ })
    if ($missingLegacyKinds.Count -gt 0) {
        throw "Project Work item kind field is missing established options: $($missingLegacyKinds -join ', '). No sync writes were made."
    }

    # Security boundary: discover repositories with an explicit PUBLIC visibility filter.
    $repoNames = @(Invoke-GhLines -Arguments @("repo", "list", $Owner, "--visibility", "public", "--limit", "1000", "--json", "name", "--jq", ".[].name") -FailureMessage "Could not discover public repositories for $Owner.")
    if ($repoNames.Count -eq 0) {
        throw "GitHub returned no public repositories. No project changes were made."
    }

    # Read all known Project item URLs before making any item writes.
    $existingUrls = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
    $existingItemUrls = @(Invoke-GhLines -Arguments @(
        "project", "item-list", "$ProjectNumber", "--owner", $Owner,
        "--limit", "1000", "--format", "json",
        "--jq", ".items[] | select(.content.url != null) | .content.url"
    ) -FailureMessage "Could not read current Project items.")
    foreach ($url in $existingItemUrls) {
        [void]$existingUrls.Add($url)
    }

    # Complete every read-only issue/PR request before changing repository labels or Project items.
    $candidateItems = [System.Collections.Generic.List[object]]::new()
    foreach ($repoName in $repoNames) {
        if ($repoName -match "/" -or $repoName -match "[\s]") {
            throw "Unexpected repository name returned by the public-only inventory: '$repoName'."
        }

        $fullName = "$Owner/$repoName"
        Write-Log "Scanning public repository $fullName"

        $issues = @(Invoke-GhJson -Arguments @(
            "issue", "list", "--repo", $fullName, "--state", "open", "--limit", "1000", "--json", "number,title,body,url,labels"
        ) -FailureMessage "Could not list open issues in $fullName.")
        foreach ($issue in $issues) {
            $candidateItems.Add([pscustomobject]@{
                Url = [string]$issue.url
                Number = [int]$issue.number
                RepositoryName = [string]$repoName
                Title = [string]$issue.title
                Body = [string]$issue.body
                Labels = @($issue.labels)
                Kind = "Issue"
            })
        }

        $pullRequests = @(Invoke-GhJson -Arguments @(
            "pr", "list", "--repo", $fullName, "--state", "open", "--limit", "1000", "--json", "number,title,body,url,labels"
        ) -FailureMessage "Could not list open pull requests in $fullName.")
        foreach ($pullRequest in $pullRequests) {
            $candidateItems.Add([pscustomobject]@{
                Url = [string]$pullRequest.url
                Number = [int]$pullRequest.number
                RepositoryName = [string]$repoName
                Title = [string]$pullRequest.title
                Body = [string]$pullRequest.body
                Labels = @($pullRequest.labels)
                Kind = "Pull request"
            })
        }
    }

    # Extend the Project field only after every public repository has been read successfully.
    # The helper preserves every existing single-select option ID.
    $kindOptionUpgrade = Ensure-BoardWorkItemKindOptions -Field $workItemKindField -DryRun:$DryRun
    if (@($kindOptionUpgrade.Added).Count -gt 0) {
        Write-Log ("Extended Work item kind options: {0}" -f (@($kindOptionUpgrade.Added) -join ", "))
    }
    if (@($kindOptionUpgrade.WouldAdd).Count -gt 0) {
        Write-Log ("DRY RUN - would extend Work item kind options: {0}" -f (@($kindOptionUpgrade.WouldAdd) -join ", "))
    }
    $workItemKindOptions = @($kindOptionUpgrade.Options | ForEach-Object { [string]$_.name })
    $expectedWorkItemKinds = @("Feature", "Bug", "Tech Debt", "Documentation", "Automation", "Research", "QA")
    $missingWorkItemKinds = @($expectedWorkItemKinds | Where-Object { $workItemKindOptions -notcontains $_ })
    if ($missingWorkItemKinds.Count -gt 0) {
        throw "Project Work item kind field is missing options: $($missingWorkItemKinds -join ', '). No sync writes were made."
    }

    if (-not $DryRun) {
        foreach ($repoName in $repoNames) {
            Ensure-CanonicalLabels -RepositoryName $repoName
        }
    }

    foreach ($candidate in $candidateItems) {
        Add-AutomaticLabels -Candidate $candidate
        Process-ProjectItem -Url $candidate.Url -Labels $candidate.Labels -Kind $candidate.Kind -KnownUrls $existingUrls
    }

    Write-Log ("Public repositories scanned: {0}" -f $repoNames.Count)
    Write-Log ("Open issues and pull requests inspected: {0}" -f $candidateItems.Count)
    Write-Log ("Existing Project items already linked: {0}" -f $script:AlreadyLinkedCount)
    Write-Log ("New Project items added: {0}" -f $script:AddedCount)
    Write-Log ("Priority fields updated: {0}" -f $script:PriorityUpdateCount)
    Write-Log ("Work item kind fields updated: {0}" -f $script:WorkItemKindUpdateCount)
    Write-Log ("Automatic labels applied: {0}" -f $script:AutomaticLabelCount)
    Write-Log ("Items with conflicting priority labels: {0}" -f $script:ConflictCount)
    Write-Log ("Items with conflicting type labels: {0}" -f $script:WorkItemKindConflictCount)

    if ($DryRun) {
        Write-Log "Dry run finished. No labels, Project items or fields were changed."
        return
    }

    Write-Log "Sync completed successfully."
    return
}
catch {
    Write-Log ("ERROR: {0}" -f $_.Exception.Message)
    throw
}
