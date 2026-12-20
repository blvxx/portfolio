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

set "SOURCE_SYNC=%~dp0sync_public_project_items.ps1"
set "SOURCE_MAPPING=%~dp0project_priority_mapping.ps1"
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
set "PREVIEW_DIR=%TEMP%\BlvxxEngineeringBoardSyncPreview"
if not exist "%PREVIEW_DIR%" mkdir "%PREVIEW_DIR%"
copy /Y "%SOURCE_SYNC%" "%PREVIEW_DIR%\sync_public_project_items.ps1" >nul
if errorlevel 1 (
    echo.
    echo Could not copy the preview sync script.
    goto :failed
)
copy /Y "%SOURCE_MAPPING%" "%PREVIEW_DIR%\project_priority_mapping.ps1" >nul
if errorlevel 1 (
    echo.
    echo Could not copy the preview mapping module.
    goto :failed
)

echo.
echo Previewing open issues and pull requests that are not on Project #2...
powershell -NoProfile -ExecutionPolicy Bypass -File "%PREVIEW_DIR%\sync_public_project_items.ps1" -Owner blvxx -ProjectNumber 2 -DryRun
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
