param(
    [string]$Owner = "blvxx",
    [string]$Title = "Blvxx Engineering Board"
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    throw "GitHub CLI 'gh' was not found. Install it first: https://cli.github.com/"
}

gh auth status
if ($LASTEXITCODE -ne 0) {
    throw "GitHub CLI is not authenticated. Run: gh auth login"
}

$projectsRaw = gh project list --owner $Owner --format json
if ($LASTEXITCODE -ne 0) {
    throw "Cannot list projects. Ensure the token has the project scope: gh auth refresh -s project"
}

$projects = @($projectsRaw | ConvertFrom-Json)
$existing = $projects | Where-Object { $_.title -eq $Title } | Select-Object -First 1

if ($null -ne $existing) {
    $projectNumber = [int]$existing.number
    Write-Host "Reusing existing project #$projectNumber"
}
else {
    $createdRaw = gh project create --owner $Owner --title $Title --format json
    if ($LASTEXITCODE -ne 0) {
        throw "Project creation failed. Check the project scope with: gh auth refresh -s project"
    }
    $created = $createdRaw | ConvertFrom-Json
    $projectNumber = [int]$created.number
    Write-Host "Created project #$projectNumber"
}

$existingFields = gh project field-list $projectNumber --owner $Owner
if ($LASTEXITCODE -ne 0) {
    throw "Cannot read project fields."
}

$fieldSpecs = @(
    @{ Name = "Priority"; Type = "SINGLE_SELECT"; Options = "P0,P1,P2,P3" },
    @{ Name = "Project"; Type = "TEXT"; Options = $null },
    @{ Name = "Type"; Type = "SINGLE_SELECT"; Options = "Feature,Bug,Tech Debt,Documentation,Automation" },
    @{ Name = "Estimate"; Type = "NUMBER"; Options = $null }
)

foreach ($field in $fieldSpecs) {
    if ($existingFields -notmatch [regex]::Escape($field.Name)) {
        $command = @("project", "field-create", "$projectNumber", "--owner", $Owner, "--name", $field.Name, "--data-type", $field.Type)
        if ($field.Options) {
            $command += @("--single-select-options", $field.Options)
        }
        gh @command
        if ($LASTEXITCODE -ne 0) {
            throw "Could not create project field '$($field.Name)'."
        }
    }
}

$publicReposRaw = gh repo list $Owner --limit 100 --json name,isPrivate --jq '.[] | select(.isPrivate == false) | .name'
if ($LASTEXITCODE -ne 0) {
    throw "Cannot discover public repositories for $Owner."
}

$publicRepos = @($publicReposRaw | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })
foreach ($repository in $publicRepos) {
    gh project link $projectNumber --owner $Owner --repo $repository
    if ($LASTEXITCODE -ne 0) {
        Write-Warning "Could not link $Owner/$repository. It may already be linked; check the project manually."
    }
}

Write-Host ""
Write-Host "Engineering board: https://github.com/users/$Owner/projects/$projectNumber"
Write-Host "Linked public repositories: $($publicRepos.Count)"
Write-Host "Next: configure issue auto-add rules in the Project Automations settings."
