@echo off
setlocal EnableExtensions
title Blvxx Engineering Board - preview sync

echo.
echo ============================================
echo   Blvxx Engineering Board - safe preview
echo ============================================
echo.
echo This is READ-ONLY. No Project items will be added.
echo Only PUBLIC repositories will be scanned.
echo.

where gh >nul 2>&1
if errorlevel 1 (
    echo GitHub CLI was not found. Install it from https://cli.github.com/
    goto :failed
)

gh auth status --hostname github.com
if errorlevel 1 (
    echo.
    echo GitHub CLI is not authenticated. Run gh auth login once.
    goto :failed
)

powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $dir=Join-Path $env:LOCALAPPDATA 'BlvxxEngineeringBoardSync'; New-Item -ItemType Directory -Path $dir -Force | Out-Null; Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/blvxx/portfolio/main/scripts/sync_public_project_items.ps1' -OutFile (Join-Path $dir 'sync_public_project_items.ps1')"
if errorlevel 1 (
    echo.
    echo Could not download the preview script.
    goto :failed
)

echo.
echo Previewing open issues and pull requests that are not on Project #2...
powershell -NoProfile -ExecutionPolicy Bypass -File "%LOCALAPPDATA%\BlvxxEngineeringBoardSync\sync_public_project_items.ps1" -Owner blvxx -ProjectNumber 2 -DryRun
if errorlevel 1 (
    echo.
    echo Preview failed. Read the error above.
    goto :failed
)

echo.
echo No Project items were changed. Review the list above before installing.
pause
exit /b 0

:failed
echo.
echo Preview could not be completed.
pause
exit /b 1
