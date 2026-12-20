@echo off
setlocal EnableExtensions
title Blvxx Engineering Board - hourly sync

echo.
echo ============================================
echo   Blvxx Engineering Board - hourly sync
echo ============================================
echo.
echo This installs a local Windows scheduled task.
echo It scans PUBLIC repositories only.
echo It uses your existing GitHub CLI login.
echo No token or secret is uploaded to GitHub.
echo.

where gh >nul 2>&1
if errorlevel 1 (
    echo GitHub CLI was not found. Install it from https://cli.github.com/
    goto :failed
)

gh auth status --hostname github.com
if errorlevel 1 (
    echo.
    echo GitHub CLI is not authenticated.
    echo Run gh auth login once, then start this installer again.
    goto :failed
)

echo.
echo Downloading the public-only sync script...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $dir=Join-Path $env:LOCALAPPDATA 'BlvxxEngineeringBoardSync'; New-Item -ItemType Directory -Path $dir -Force | Out-Null; Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/blvxx/portfolio/main/scripts/sync_public_project_items.ps1' -OutFile (Join-Path $dir 'sync_public_project_items.ps1')"
if errorlevel 1 (
    echo.
    echo Could not download the sync script.
    goto :failed
)

echo.
echo Running the first sync now. Existing open issues and PRs may be added...
powershell -NoProfile -ExecutionPolicy Bypass -File "%LOCALAPPDATA%\BlvxxEngineeringBoardSync\sync_public_project_items.ps1" -Owner blvxx -ProjectNumber 2
if errorlevel 1 (
    echo.
    echo Initial sync failed. The hourly task was not installed.
    goto :failed
)

echo.
echo Installing the hourly task for the current Windows user...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $script=Join-Path $env:LOCALAPPDATA 'BlvxxEngineeringBoardSync\sync_public_project_items.ps1'; $task='Blvxx Engineering Board Sync'; $arguments='-NoProfile -ExecutionPolicy Bypass -File "' + $script + '" -Owner blvxx -ProjectNumber 2'; $action=New-ScheduledTaskAction -Execute 'powershell.exe' -Argument $arguments; $hourly=New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) -RepetitionInterval (New-TimeSpan -Hours 1) -RepetitionDuration (New-TimeSpan -Days 3650); $logon=New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME; $principal=New-ScheduledTaskPrincipal -UserId ([Security.Principal.WindowsIdentity]::GetCurrent().Name) -LogonType Interactive -RunLevel Limited; $settings=New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 20); Register-ScheduledTask -TaskName $task -Action $action -Trigger @($hourly,$logon) -Principal $principal -Settings $settings -Description 'Add open issues and pull requests from blvxx public repositories to Engineering Board #2.' -Force | Out-Null"
if errorlevel 1 (
    echo.
    echo Sync works manually, but Task Scheduler could not be configured.
    goto :failed
)

echo.
echo ============================================
echo   Hourly project sync installed.
echo ============================================
echo.
echo Task name: Blvxx Engineering Board Sync
echo Frequency: every hour while you are signed in to Windows.
echo Log: %%LOCALAPPDATA%%\BlvxxEngineeringBoardSync\sync.log
echo.
echo The task only adds open issues and pull requests.
echo It never closes, archives or deletes Project items.
echo.
pause
exit /b 0

:failed
echo.
echo Setup did not finish. Read the error above.
pause
exit /b 1
