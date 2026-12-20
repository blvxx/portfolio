@echo off
setlocal EnableExtensions
title Blvxx Engineering Board - update and sync

set "RUNNER=%LOCALAPPDATA%\BlvxxEngineeringBoardSync\run_project_sync.ps1"
if not exist "%RUNNER%" (
    echo.
    echo The self-updating runner is not installed yet.
    echo Run INSTALL-PROJECT-SYNC.cmd from the setup bundle once.
    goto :failed
)

echo.
echo Checking for the latest sync version on GitHub main...
powershell -NoProfile -ExecutionPolicy Bypass -File "%RUNNER%" -Owner blvxx -ProjectNumber 2
if errorlevel 1 (
    echo.
    echo Sync failed. Read the log:
    echo %LOCALAPPDATA%\BlvxxEngineeringBoardSync\sync.log
    goto :failed
)

echo.
echo Sync completed. The latest published version was used when available.
pause
exit /b 0

:failed
echo.
pause
exit /b 1
