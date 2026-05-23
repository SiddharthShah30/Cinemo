@echo off
REM Quick GitHub Setup Script
REM This helps you push your code to GitHub

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║         CINEMO - GitHub Setup for Deployment                  ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Error: Git not installed!
    echo.
    echo Install from: https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

echo ✅ Git ready
echo.

REM Get GitHub username
set /p GITHUB_USER="Enter your GitHub username: "
if "%GITHUB_USER%"=="" (
    echo ❌ Username required
    pause
    exit /b 1
)

echo.
echo ✅ Setting up GitHub repository...
echo.

REM Initialize git repo
git init
echo ✅ Initialized Git repository

REM Configure git
git config user.name "Cinemo Developer"
git config user.email "you@example.com"
echo ✅ Git configured

REM Add all files
git add .
echo ✅ Added all files

REM Create initial commit
git commit -m "Initial Cinemo commit - streaming app ready to deploy"
echo ✅ Committed files

REM Add remote
git remote add origin https://github.com/%GITHUB_USER%/cinemo.git
echo ✅ Added GitHub remote

REM Set main branch
git branch -M main
echo ✅ Set main branch

REM Push to GitHub
echo.
echo ⏳ Pushing to GitHub (enter your GitHub token when prompted)...
echo Instructions:
echo   1. A browser may open - authorize if asked
echo   2. Or enter your Personal Access Token
echo   3. See: https://github.com/settings/tokens
echo.
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo ❌ Push failed!
    echo.
    echo Possible fixes:
    echo   1. Check internet connection
    echo   2. Verify GitHub username is correct
    echo   3. Create Personal Access Token: https://github.com/settings/tokens
    echo   4. Use token as password
    echo.
    pause
    exit /b 1
)

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                    ✅ SUCCESS!                                 ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo Your code is now on GitHub!
echo.
echo Repository URL:
echo   https://github.com/%GITHUB_USER%/cinemo
echo.
echo Next steps:
echo   1. Visit https://vercel.com
echo   2. Sign up with GitHub
echo   3. Import this repository
echo   4. Deploy!
echo.
echo For detailed instructions, see: DEPLOY_NOW.md
echo.
pause
