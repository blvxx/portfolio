@echo off
setlocal EnableExtensions
title Blvxx Engineering Board setup

echo.
echo ============================================
echo   Blvxx Engineering Board - free setup
echo ============================================
echo.
echo This script uses your own GitHub login.
echo It only links PUBLIC repositories.
echo No GitHub token is sent to anyone.
echo.

where gh >nul 2>&1
if errorlevel 1 (
    echo GitHub CLI was not found. Trying to install it with Windows Package Manager...
    where winget >nul 2>&1
    if errorlevel 1 (
        echo.
        echo winget is unavailable. Install GitHub CLI from:
        echo https://cli.github.com/
        echo Then run this file again.
        goto :failed
    )
    winget install --id GitHub.cli --exact --source winget --accept-source-agreements --accept-package-agreements
    if errorlevel 1 (
        echo.
        echo GitHub CLI installation did not complete.
        echo Install it manually from https://cli.github.com/ and run this file again.
        goto :failed
    )
    set "PATH=%ProgramFiles%\GitHub CLI;%LOCALAPPDATA%\Programs\GitHub CLI;%PATH%"
    where gh >nul 2>&1
    if errorlevel 1 (
        echo.
        echo GitHub CLI was installed. Close this window and run this file once more.
        goto :failed
    )
)

gh --version
echo.
gh auth status -h github.com >nul 2>&1
if errorlevel 1 (
    echo A GitHub browser sign-in will open now.
    gh auth login --hostname github.com --git-protocol https --web
    if errorlevel 1 (
        echo.
        echo GitHub sign-in did not complete.
        goto :failed
    )
)

echo.
echo Requesting the GitHub Projects permission.
echo GitHub may ask you to confirm this in your browser.
gh auth refresh -h github.com -s project
if errorlevel 1 (
    echo.
    echo The Projects permission was not granted.
    echo No board was created. Run this file again after authorizing the permission.
    goto :failed
)

echo.
echo Downloading the verified board setup script from blvxx/portfolio...
set "BOARD_SCRIPT=%TEMP%\blvxx-create-engineering-board.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/blvxx/portfolio/main/scripts/create_engineering_board.ps1' -OutFile $env:BOARD_SCRIPT"
if errorlevel 1 (
    echo.
    echo Could not download the setup script.
    echo Check your internet connection and try again.
    goto :failed
)

echo.
echo Creating or reusing the Engineering Board and linking public repositories...
powershell -NoProfile -ExecutionPolicy Bypass -File "%BOARD_SCRIPT%"
if errorlevel 1 (
    echo.
    echo Setup did not finish successfully. Read the error above.
    goto :failed
)

echo.
echo ============================================
echo   Setup finished. Open the board URL above.
echo ============================================
pause
exit /b 0

:failed
echo.
echo Setup stopped. No private repositories were accessed.
pause
exit /b 1
