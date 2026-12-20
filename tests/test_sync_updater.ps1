$ErrorActionPreference = "Stop"

function Assert-Check {
    param([object]$Condition, [string]$Message)
    if (-not [bool]$Condition) {
        throw "Assertion failed: $Message"
    }
}

$runnerPath = Join-Path $PSScriptRoot "..\scripts\run_project_sync.ps1"
$installerPath = Join-Path $PSScriptRoot "..\scripts\install_project_sync.ps1"
$syncPath = Join-Path $PSScriptRoot "..\scripts\sync_public_project_items.ps1"
$mappingPath = Join-Path $PSScriptRoot "..\scripts\project_priority_mapping.ps1"
$manifestPath = Join-Path $PSScriptRoot "..\scripts\sync-manifest.json"
$manualCommandPath = Join-Path $PSScriptRoot "..\scripts\RUN-PROJECT-SYNC.cmd"
$bootstrapperPath = Join-Path $PSScriptRoot "..\scripts\enable_project_sync_autoupdates.ps1"

foreach ($path in @($runnerPath, $installerPath, $syncPath, $mappingPath, $manifestPath, $manualCommandPath, $bootstrapperPath)) {
    Assert-Check (Test-Path -LiteralPath $path -PathType Leaf) "required self-updater file is present: $path"
}

foreach ($path in @($runnerPath, $installerPath, $syncPath, $mappingPath, $bootstrapperPath)) {
    $tokens = $null
    $parseErrors = $null
    [void][System.Management.Automation.Language.Parser]::ParseFile($path, [ref]$tokens, [ref]$parseErrors)
    Assert-Check ($parseErrors.Count -eq 0) "PowerShell parser accepts $path"
}

$manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
Assert-Check ($manifest.version -match "^\d{4}\.\d{2}\.\d{2}\.\d+$") "manifest has a sortable release version"
Assert-Check (@($manifest.files).Count -ge 2) "manifest contains the entrypoint and mapping module"
Assert-Check (@($manifest.files) -contains $manifest.entrypoint) "manifest entrypoint is in the file list"

foreach ($relativePath in @($manifest.files)) {
    Assert-Check ($relativePath -match "^scripts/[A-Za-z0-9._-]+\.ps1$") "manifest only allows safe scripts paths"
    $fileName = Split-Path -Leaf $relativePath
    $localPath = Join-Path (Split-Path -Parent $runnerPath) $fileName
    Assert-Check (Test-Path -LiteralPath $localPath -PathType Leaf) "manifest dependency exists: $fileName"

    $source = Get-Content -LiteralPath $localPath -Raw -Encoding UTF8
    $marker = [regex]::Match($source, "(?m)^# Blvxx-Project-Sync-Version:\s*([0-9]{4}\.[0-9]{2}\.[0-9]{2}\.[0-9]+)\s*$")
    Assert-Check ($marker.Success) "dependency has a version marker: $fileName"
    Assert-Check ($marker.Groups[1].Value -eq $manifest.version) "dependency version matches manifest: $fileName"
    Assert-Check ($source -notmatch "(?i)<!doctype\s+html|<html") "dependency is not an HTML page: $fileName"
}

# Execute named-parameter script invocation using the installed Windows PowerShell runtime.
$bindingTestDirectory = Join-Path $env:TEMP ("blvxx-runner-binding-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $bindingTestDirectory -Force | Out-Null
$bindingResultPath = Join-Path $bindingTestDirectory "bound-parameters.txt"
$bindingScriptPath = Join-Path $bindingTestDirectory "binding-target.ps1"
@'
param(
    [string]$Owner,
    [int]$ProjectNumber,
    [string]$LogPath
)
Set-Content -LiteralPath $env:BLVXX_BINDING_RESULT -Value ("{0}|{1}|{2}" -f $Owner, $ProjectNumber, $LogPath)
'@ | Set-Content -LiteralPath $bindingScriptPath -Encoding ASCII
$previousBindingResult = $env:BLVXX_BINDING_RESULT
try {
    $env:BLVXX_BINDING_RESULT = $bindingResultPath
    $bindingParameters = @{
        Owner = [string]"blvxx"
        ProjectNumber = [int]2
        LogPath = [string]"C:\sync.log"
    }
    & $bindingScriptPath @bindingParameters
    $boundValue = Get-Content -LiteralPath $bindingResultPath -Raw
    Assert-Check ($boundValue -eq "blvxx|2|C:\sync.log") "named hashtable binding preserves Owner and numeric ProjectNumber"
}
finally {
    if ($null -eq $previousBindingResult) {
        Remove-Item Env:\BLVXX_BINDING_RESULT -ErrorAction SilentlyContinue
    }
    else {
        $env:BLVXX_BINDING_RESULT = $previousBindingResult
    }
    Remove-Item -LiteralPath $bindingTestDirectory -Recurse -Force -ErrorAction SilentlyContinue
}

$runner = Get-Content -LiteralPath $runnerPath -Raw
$htmlDocumentPattern = "(?is)^\s*(?:<!doctype\s+html|<html(?:\s|>))"
Assert-Check (-not ($runner -match $htmlDocumentPattern)) "PowerShell runner source is not rejected because it contains its own HTML guard"
Assert-Check ("<!doctype html><html>" -match $htmlDocumentPattern) "a real HTML document is detected at the beginning of the file"
Assert-Check ($runner -match "Get-GitHubFileBytes") "runner fetches content through GitHub CLI"
Assert-Check ($runner -match 'contents/\$RelativePath') "runner fetches files through the Contents API"
Assert-Check ($runner -match '\-X GET') "runner explicitly uses GET for Contents API reads"
Assert-Check ($runner -match '\-f ref=main') "runner explicitly selects the main branch"
Assert-Check ($runner -notmatch '\?ref=main') "runner passes the branch ref as a separate GitHub CLI field"
Assert-Check ($runner -notmatch "raw\.githubusercontent\.com|Invoke-WebRequest") "runner does not depend on the raw content host"
Assert-Check ($runner -match "Get-LatestCachedRelease") "runner can fall back to a cached release"
Assert-Check ($runner -match "ref=main") "runner requests the latest files from the main branch"
Assert-Check ($runner -match '\$syncParameters\s*=\s*@\{') "runner binds runtime arguments using a named hashtable"
Assert-Check ($runner -match 'ProjectNumber\s*=\s*\[int\]\$ProjectNumber') "runner keeps ProjectNumber numeric"
Assert-Check ($runner -match '\$release\.EntryPoint\s+@syncParameters') "runner splats named parameters into the runtime entrypoint"
Assert-Check ($runner -notmatch '\$syncArguments') "runner does not use a positional string array for script parameters"
Assert-Check ($runner -match "Get-FileHash") "runner verifies cached release consistency"
Assert-Check ($runner -notmatch "\bexit\s+[01]\b") "runner returns control to its caller instead of exiting the installer process"
Assert-Check ($runner -notmatch "gh auth token|gh secret set|PROJECT_AUTOMATION_TOKEN") "runner does not export or upload the local token"

$installer = Get-Content -LiteralPath $installerPath -Raw
Assert-Check ($installer -match '\$runnerParameters\s*=\s*@\{') "installer uses named parameter binding for the runner"
Assert-Check ($installer -match '\$resolvedRunnerScript\s+@runnerParameters') "installer does not pass owner positionally to ProjectNumber"
Assert-Check ($installer -match "RunnerScriptPath") "installer accepts the stable runner path"
Assert-Check ($installer -match "resolvedRunnerScript") "scheduled task uses the stable runner"
Assert-Check ($installer -match "LogonType Interactive") "scheduled task uses the signed-in interactive session"

$installCmd = Get-Content -LiteralPath (Join-Path $PSScriptRoot "..\scripts\INSTALL-PROJECT-SYNC.cmd") -Raw
Assert-Check ($installCmd -match "SOURCE_RUNNER") "Windows installer copies the self-updater"
Assert-Check ($installCmd -match "RunnerScriptPath") "Windows installer registers the self-updater"

$manualCmd = Get-Content -LiteralPath $manualCommandPath -Raw
Assert-Check ($manualCmd -match "run_project_sync\.ps1") "manual command invokes the self-updater"

$bootstrapper = Get-Content -LiteralPath $bootstrapperPath -Raw
Assert-Check (-not ($bootstrapper -match $htmlDocumentPattern)) "bootstrapper source is not rejected because it contains the HTML guard"
Assert-Check ($bootstrapper -match "Get-GitHubFileBytes") "one-command bootstrapper uses GitHub CLI Contents API"
Assert-Check ($bootstrapper -match "gh api") "one-command bootstrapper uses the existing GitHub CLI login"
Assert-Check ($bootstrapper -match '\-X GET') "one-command bootstrapper explicitly uses GET for Contents API reads"
Assert-Check ($bootstrapper -match '\-f ref=main') "one-command bootstrapper explicitly selects the main branch"
Assert-Check ($bootstrapper -notmatch '\?ref=main') "one-command bootstrapper passes the branch ref as a separate GitHub CLI field"
Assert-Check ($bootstrapper -notmatch "raw\.githubusercontent\.com|Invoke-WebRequest") "one-command bootstrapper does not depend on the raw content host"
Assert-Check ($bootstrapper -match "RunnerScriptPath") "one-command bootstrapper switches the task to the stable runner"
Assert-Check ($bootstrapper -notmatch "gh auth token|gh secret set|PROJECT_AUTOMATION_TOKEN") "bootstrapper does not export or upload the local token"

Write-Host "Self-updater tests passed: safe manifest, matching versions, GitHub CLI Contents API downloads, cache fallback, one-command bootstrap, PowerShell 5.1 syntax, no token export and stable scheduled-task target."
