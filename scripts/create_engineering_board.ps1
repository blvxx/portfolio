[CmdletBinding()]
param(
    [string]$Owner = "blvxx",
    [string]$Title = "Blvxx Engineering Board"
)

$ErrorActionPreference = "Stop"

. (Join-Path $PSScriptRoot "project_priority_mapping.ps1")

function Invoke-Gh {
    param([string[]]$Arguments, [string]$FailureMessage)

    $output = & gh @Arguments 2>&1
    if ($LASTEXITCODE -ne 0) {
        $detail = ($output | Out-String).Trim()
        if ($detail) {
            throw ($FailureMessage + [Environment]::NewLine + $detail)
        }
        throw $FailureMessage
    }
    return $output
}

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    throw "GitHub CLI 'gh' was not found. Install it first: https://cli.github.com/"
}

Invoke-Gh -Arguments @("auth", "status") -FailureMessage "GitHub CLI is not authenticated. Run: gh auth login" | Out-Null

# gh project commands require the project scope; this list operation verifies it.
$projectListArguments = @("project", "list", "--owner", $Owner, "--limit", "100", "--format", "json", "--jq", ".projects")
try {
    # Try the existing login first. Do not trigger browser authorization on every run.
    $projectsRaw = Invoke-Gh -Arguments $projectListArguments -FailureMessage "Cannot list projects."
}
catch {
    $projectError = $_.Exception.Message
    if ($projectError -notmatch '(?i)(missing|required).{0,80}scopes?.{0,80}(project|read:project)|(project|read:project).{0,80}scopes?') {
        throw
    }

    Write-Host "GitHub Projects permission is missing. Requesting it once..."
    Invoke-Gh -Arguments @("auth", "refresh", "--hostname", "github.com", "--scopes", "project") -FailureMessage "Could not grant GitHub Projects permission. Run: gh auth refresh -s project" | Out-Null
    $projectsRaw = Invoke-Gh -Arguments $projectListArguments -FailureMessage "Cannot list projects after authorizing the Projects scope."
}
try {
    $projectsJson = $projectsRaw -join [Environment]::NewLine
    $projects = @(ConvertFrom-Json -InputObject $projectsJson)
}
catch {
    throw "GitHub CLI returned invalid JSON while listing Projects: $($_.Exception.Message)"
}

$existing = $projects | Where-Object { $_.title -eq $Title } | Select-Object -First 1
$projectWasCreated = $false

if ($null -ne $existing) {
    $projectNumber = [int]$existing.number
    Write-Host "Reusing existing project #$projectNumber"
}
else {
    $createdRaw = Invoke-Gh -Arguments @("project", "create", "--owner", $Owner, "--title", $Title, "--format", "json") -FailureMessage "Project creation failed. Check the project scope with: gh auth refresh -s project"
    try {
        $createdJson = $createdRaw -join [Environment]::NewLine
        $created = ConvertFrom-Json -InputObject $createdJson
    }
    catch {
        throw "GitHub CLI returned invalid JSON while creating the Project: $($_.Exception.Message)"
    }
    $projectNumber = [int]$created.number
    if ($projectNumber -le 0) {
        throw "GitHub CLI did not return a valid Project number."
    }
    $projectWasCreated = $true
    Write-Host "Created project #$projectNumber"
}

if ($projectWasCreated) {
    $description = "Cross-repository engineering backlog for public blvxx projects. Issues remain in their owning repositories; this Project tracks priority, status and effort."
    Invoke-Gh -Arguments @("project", "edit", "$projectNumber", "--owner", $Owner, "--description", $description) -FailureMessage "Could not set the Project description." | Out-Null
}

$fieldSpecs = @(
    @{ Name = "Priority"; Type = "SINGLE_SELECT"; Options = "P0,P1,P2,P3" },
    @{ Name = "Project"; Type = "TEXT"; Options = $null },
    @{ Name = "Work item kind"; Type = "SINGLE_SELECT"; Options = "Feature,Bug,Tech Debt,Documentation,Automation,Research,QA" },
    @{ Name = "Effort points"; Type = "NUMBER"; Options = $null }
)

$existingFieldsRaw = Invoke-Gh -Arguments @("project", "field-list", "$projectNumber", "--owner", $Owner, "--limit", "100", "--format", "json", "--jq", ".fields") -FailureMessage "Cannot read project fields."
try {
    $existingFieldsJson = $existingFieldsRaw -join [Environment]::NewLine
    $existingFields = @(ConvertFrom-Json -InputObject $existingFieldsJson)
}
catch {
    throw "GitHub CLI returned invalid JSON while listing Project fields: $($_.Exception.Message)"
}
$existingFieldNames = @($existingFields | ForEach-Object { $_.name })

foreach ($field in $fieldSpecs) {
    if ($existingFieldNames -notcontains $field.Name) {
        $command = @("project", "field-create", "$projectNumber", "--owner", $Owner, "--name", $field.Name, "--data-type", $field.Type)
        if ($field.Options) {
            $command += @("--single-select-options", $field.Options)
        }
        Invoke-Gh -Arguments $command -FailureMessage "Could not create project field '$($field.Name)'." | Out-Null
        Write-Host "Created field: $($field.Name)"
    }
    else {
        Write-Host "Field already exists: $($field.Name)"
    }
}

# Read the field again and safely migrate older Work item kind fields. Existing option IDs
# are included in the replacement mutation so current item selections remain intact.
$configuredFieldsRaw = Invoke-Gh -Arguments @("project", "field-list", "$projectNumber", "--owner", $Owner, "--limit", "100", "--format", "json", "--jq", ".fields") -FailureMessage "Could not read configured Project fields."
$configuredFieldsJson = $configuredFieldsRaw -join [Environment]::NewLine
$configuredFields = @(ConvertFrom-Json -InputObject $configuredFieldsJson)
$configuredKindField = $configuredFields | Where-Object { $_.name -eq "Work item kind" } | Select-Object -First 1
if ($null -eq $configuredKindField) {
    throw "Project Work item kind field was not found after setup."
}
$kindOptionUpgrade = Ensure-BoardWorkItemKindOptions -Field $configuredKindField
if (@($kindOptionUpgrade.Added).Count -gt 0) {
    Write-Host ("Extended Work item kind options: {0}" -f (@($kindOptionUpgrade.Added) -join ", "))
}

# Query the public-only inventory directly. Private repository names are never listed.
$publicReposRaw = Invoke-Gh -Arguments @("repo", "list", $Owner, "--visibility", "public", "--limit", "1000", "--json", "name", "--jq", ".[].name") -FailureMessage "Cannot list public repositories for $Owner."
$publicRepos = @($publicReposRaw | ForEach-Object { "$_".Trim() } | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })

if ($publicRepos.Count -eq 0) {
    throw "No public repositories were returned for $Owner. Nothing was linked."
}

$linkedCount = 0
$alreadyLinkedCount = 0
foreach ($repository in $publicRepos) {
    $linkOutput = & gh project link $projectNumber --owner $Owner --repo $repository 2>&1
    if ($LASTEXITCODE -eq 0) {
        $linkedCount++
        Write-Host "Linked: $Owner/$repository"
        continue
    }

    $message = ($linkOutput | Out-String).Trim()
    if ($message -match "(?i)already linked|is already linked|already exists") {
        $alreadyLinkedCount++
        Write-Host "Already linked: $Owner/$repository"
        continue
    }

    throw "Could not link $Owner/$repository to Project #$projectNumber." + [Environment]::NewLine + $message
}

# Read back the configured fields so the bootstrapper cannot report success on a partial setup.
$verifiedFieldsRaw = Invoke-Gh -Arguments @("project", "field-list", "$projectNumber", "--owner", $Owner, "--limit", "100", "--format", "json", "--jq", ".fields") -FailureMessage "Could not verify project fields."
$verifiedFieldsJson = $verifiedFieldsRaw -join [Environment]::NewLine
$verifiedFields = @(ConvertFrom-Json -InputObject $verifiedFieldsJson)
$verifiedNames = @($verifiedFields | ForEach-Object { $_.name })
$missingFields = @($fieldSpecs | Where-Object { $verifiedNames -notcontains $_.Name } | ForEach-Object { $_.Name })
if ($missingFields.Count -gt 0) {
    throw "Project setup is incomplete. Missing fields: $($missingFields -join ', ')"
}
$verifiedKindField = $verifiedFields | Where-Object { $_.name -eq "Work item kind" } | Select-Object -First 1
$verifiedKindOptions = @($verifiedKindField.options | ForEach-Object { [string]$_.name })
$expectedKindOptions = @("Feature", "Bug", "Tech Debt", "Documentation", "Automation", "Research", "QA")
$missingKindOptions = @($expectedKindOptions | Where-Object { $verifiedKindOptions -notcontains $_ })
if ($missingKindOptions.Count -gt 0) {
    throw "Project Work item kind field is missing options: $($missingKindOptions -join ', ')"
}

Write-Host ""
Write-Host "Engineering board: https://github.com/users/$Owner/projects/$projectNumber"
Write-Host "Public repositories discovered: $($publicRepos.Count)"
Write-Host "New links created: $linkedCount"
Write-Host "Already linked: $alreadyLinkedCount"
Write-Host "Custom fields verified: $($fieldSpecs.Count)"
Write-Host "Next: configure the Project's Auto-add workflow according to your GitHub plan limits."
