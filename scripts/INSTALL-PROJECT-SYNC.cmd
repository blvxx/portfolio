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

set "SOURCE_SYNC=%~dp0sync_public_project_items.ps1"
set "SOURCE_INSTALLER=%~dp0install_project_sync.ps1"
set "SOURCE_MAPPING=%~dp0project_priority_mapping.ps1"
set "SOURCE_RUNNER=%~dp0run_project_sync.ps1"
if not exist "%SOURCE_RUNNER%" (
    echo.
    echo Missing run_project_sync.ps1.
    echo Extract the complete Blvxx-Engineering-Board-Sync.zip first.
    goto :failed
)
if not exist "%SOURCE_MAPPING%" (
    echo.
    echo Missing project_priority_mapping.ps1.
    echo Extract the complete Blvxx-Engineering-Board-Sync.zip first.
    goto :failed
)
if not exist "%SOURCE_SYNC%" (
    echo.
    echo Missing sync_public_project_items.ps1.
    echo Extract the complete Blvxx-Engineering-Board-Sync.zip first.
    goto :failed
)
if not exist "%SOURCE_INSTALLER%" (
    echo.
    echo Missing install_project_sync.ps1.
    echo Extract the complete Blvxx-Engineering-Board-Sync.zip first.
    goto :failed
)
set "SYNC_DIR=%LOCALAPPDATA%\BlvxxEngineeringBoardSync"
if not exist "%SYNC_DIR%" mkdir "%SYNC_DIR%"
copy /Y "%SOURCE_SYNC%" "%SYNC_DIR%\sync_public_project_items.ps1" >nul
if errorlevel 1 goto :failed
copy /Y "%SOURCE_INSTALLER%" "%SYNC_DIR%\install_project_sync.ps1" >nul
if errorlevel 1 goto :failed
copy /Y "%SOURCE_MAPPING%" "%SYNC_DIR%\project_priority_mapping.ps1" >nul
if errorlevel 1 goto :failed
copy /Y "%SOURCE_RUNNER%" "%SYNC_DIR%\run_project_sync.ps1" >nul
if errorlevel 1 goto :failed

echo.
echo Running the first sync and installing the hourly task...
powershell -NoProfile -ExecutionPolicy Bypass -File "%SYNC_DIR%\install_project_sync.ps1" -Owner blvxx -ProjectNumber 2 -SyncScriptPath "%SYNC_DIR%\sync_public_project_items.ps1" -RunnerScriptPath "%SYNC_DIR%\run_project_sync.ps1"
if errorlevel 1 (
    echo.
    echo Setup did not finish. Read the PowerShell error above.
    goto :failed
)

echo.
echo ============================================
echo   Hourly project sync installed.
echo ============================================
echo.
echo Task name: Blvxx Engineering Board Sync
echo Frequency: every hour while you are signed in to Windows.
echo Updates: automatically downloads the latest sync version from portfolio main.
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
