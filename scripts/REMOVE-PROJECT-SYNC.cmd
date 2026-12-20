@echo off
setlocal EnableExtensions
title Remove Blvxx Engineering Board sync

echo.
echo Removing the hourly Blvxx Engineering Board sync task...
schtasks.exe /Delete /TN "Blvxx Engineering Board Sync" /F
if errorlevel 1 (
    echo.
    echo The task may already be absent. No repository files were changed.
)
echo.
echo The local script and sync log are kept here:
echo %%LOCALAPPDATA%%\BlvxxEngineeringBoardSync
echo You can delete that folder manually after reviewing the log.
pause
