[CmdletBinding()]
param(
    [string]$Owner = "blvxx",
    [int]$ProjectNumber = 2,
    [Parameter(Mandatory = $true)]
    [string]$SyncScriptPath,
    [string]$RunnerScriptPath
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    throw "GitHub CLI was not found. Install it from https://cli.github.com/."
}

$authOutput = & gh auth status --hostname github.com 2>&1
if ($LASTEXITCODE -ne 0) {
    throw "GitHub CLI is not authenticated. Run gh auth login once, then retry."
}

$loginOutput = & gh api user --jq ".login" 2>&1
if ($LASTEXITCODE -ne 0) {
    throw "Could not read the authenticated GitHub account."
}
$login = ($loginOutput | Out-String).Trim()
if ($login -ne $Owner) {
    throw "Authenticated GitHub account is '$login'; expected '$Owner'. No Project changes were made."
}

if (-not (Test-Path -LiteralPath $SyncScriptPath -PathType Leaf)) {
    throw "Sync script was not found: $SyncScriptPath"
}
$resolvedSyncScript = (Resolve-Path -LiteralPath $SyncScriptPath).Path

if ([string]::IsNullOrWhiteSpace($RunnerScriptPath)) {
    $RunnerScriptPath = Join-Path (Split-Path -Parent $resolvedSyncScript) "run_project_sync.ps1"
}
if (-not (Test-Path -LiteralPath $RunnerScriptPath -PathType Leaf)) {
    throw "Self-updating runner was not found: $RunnerScriptPath"
}
$resolvedRunnerScript = (Resolve-Path -LiteralPath $RunnerScriptPath).Path

Write-Host "Running the initial public-only issue/PR sync through the self-updater..."
$runnerParameters = @{
    Owner = [string]$Owner
    ProjectNumber = [int]$ProjectNumber
}
& $resolvedRunnerScript @runnerParameters
if (-not $?) {
    throw "Initial self-updating sync failed. The scheduled task was not changed."
}

$taskName = "Blvxx Engineering Board Sync"
$identity = [Security.Principal.WindowsIdentity]::GetCurrent().Name
$powerShellPath = Join-Path $PSHOME "powershell.exe"
$actionArguments = '-NoProfile -ExecutionPolicy Bypass -File "{0}" -Owner {1} -ProjectNumber {2}' -f $resolvedRunnerScript, $Owner, $ProjectNumber

$action = New-ScheduledTaskAction -Execute $powerShellPath -Argument $actionArguments
$hourlyTrigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) -RepetitionInterval (New-TimeSpan -Hours 1) -RepetitionDuration (New-TimeSpan -Days 3650)
$logonTrigger = New-ScheduledTaskTrigger -AtLogOn -User $identity
$principal = New-ScheduledTaskPrincipal -UserId $identity -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 20)

Register-ScheduledTask -TaskName $taskName -Action $action -Trigger @($hourlyTrigger, $logonTrigger) -Principal $principal -Settings $settings -Description "Auto-update and sync open issues, pull requests and explicit fields from blvxx public repositories to Engineering Board #2." -Force | Out-Null

Write-Host ""
Write-Host "Hourly project sync installed."
Write-Host "Task: $taskName"
Write-Host "Runs hourly and when this Windows user signs in."
Write-Host "The runner downloads the latest version from the portfolio main branch and falls back to the last known-good cached release."
Write-Host "Log: $env:LOCALAPPDATA\BlvxxEngineeringBoardSync\sync.log"
Write-Host "The task uses the current interactive Windows session; it does not store a Windows password."
