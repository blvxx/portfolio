[CmdletBinding()]
param(
    [string]$Owner = "blvxx",
    [int]$ProjectNumber = 2,
    [Parameter(Mandatory = $true)]
    [string]$SyncScriptPath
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

Write-Host "Running the initial public-only issue/PR sync..."
& $resolvedSyncScript -Owner $Owner -ProjectNumber $ProjectNumber

$taskName = "Blvxx Engineering Board Sync"
$identity = [Security.Principal.WindowsIdentity]::GetCurrent().Name
$powerShellPath = Join-Path $PSHOME "powershell.exe"
$actionArguments = '-NoProfile -ExecutionPolicy Bypass -File "{0}" -Owner {1} -ProjectNumber {2}' -f $resolvedSyncScript, $Owner, $ProjectNumber

$action = New-ScheduledTaskAction -Execute $powerShellPath -Argument $actionArguments
$hourlyTrigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) -RepetitionInterval (New-TimeSpan -Hours 1) -RepetitionDuration (New-TimeSpan -Days 3650)
$logonTrigger = New-ScheduledTaskTrigger -AtLogOn -User $identity
$principal = New-ScheduledTaskPrincipal -UserId $identity -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 20)

Register-ScheduledTask -TaskName $taskName -Action $action -Trigger @($hourlyTrigger, $logonTrigger) -Principal $principal -Settings $settings -Description "Add open issues and pull requests from blvxx public repositories to Engineering Board #2." -Force | Out-Null

Write-Host ""
Write-Host "Hourly project sync installed."
Write-Host "Task: $taskName"
Write-Host "Runs hourly and when this Windows user signs in."
Write-Host "Log: $env:LOCALAPPDATA\BlvxxEngineeringBoardSync\sync.log"
Write-Host "The task uses the current interactive Windows session; it does not store a Windows password."
