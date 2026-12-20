@echo off
setlocal EnableExtensions
title Remove Blvxx Engineering Board sync

echo.
echo Removing the hourly Blvxx Engineering Board sync task...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$task=Get-ScheduledTask -TaskName 'Blvxx Engineering Board Sync' -ErrorAction SilentlyContinue; if ($null -ne $task) { Unregister-ScheduledTask -InputObject $task -Confirm:$false; Write-Host 'Scheduled task removed.' } else { Write-Host 'Scheduled task is already absent.' }"
if errorlevel 1 (
    echo.
    echo Could not remove the task. Open Task Scheduler and remove it manually.
    goto :failed
)
echo.
echo The local script and sync log are kept here:
echo %%LOCALAPPDATA%%\BlvxxEngineeringBoardSync
echo You can delete that folder manually after reviewing the log.
pause
exit /b 0

:failed
pause
exit /b 1
