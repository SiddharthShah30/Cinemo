@echo off
REM Icon Generator Script for Cinemo PWA & Android (Windows)
REM Generates all required icons from a single source image

echo.
echo 🎨 Cinemo Icon Generator
echo ========================
echo.

REM Check if source image exists
if not exist "icon-source.png" (
    echo ❌ Error: icon-source.png not found!
    echo.
    echo 📸 Please create a 512x512 PNG image named 'icon-source.png'
    echo.
    echo Recommended:
    echo - Use the Cinemo logo or app icon
    echo - 512x512 pixels minimum
    echo - PNG format with transparency
    pause
    exit /b 1
)

echo ✅ Found icon-source.png
echo.

REM Check for ImageMagick
where magick >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    where convert >nul 2>nul
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ ImageMagick not found!
        echo.
        echo Install ImageMagick:
        echo   Chocolatey: choco install imagemagick
        echo   Direct:     https://imagemagick.org/script/download.php
        echo.
        echo Then restart this script.
        pause
        exit /b 1
    )
    set MAGICK=convert
) else (
    set MAGICK=magick
)

echo 📦 Generating icons...
echo.

REM Create output directories
if not exist "frontend\public" mkdir frontend\public
if not exist "mobile\assets" mkdir mobile\assets

REM PWA Icons
echo 🌐 PWA Icons:
%MAGICK% icon-source.png -resize 192x192 frontend\public\icon-192.png
echo    ✅ icon-192.png (192x192)

%MAGICK% icon-source.png -resize 512x512 frontend\public\icon-512.png
echo    ✅ icon-512.png (512x512)

%MAGICK% icon-source.png -resize 96x96 frontend\public\icon-96.png
echo    ✅ icon-96.png (96x96 - shortcuts)

REM Android Icons
echo.
echo 🤖 Android Icons:
%MAGICK% icon-source.png -resize 192x192 mobile\assets\icon.png
echo    ✅ icon.png (192x192)

%MAGICK% icon-source.png -resize 1024x1024 mobile\assets\adaptive-icon.png
echo    ✅ adaptive-icon.png (1024x1024)

REM Favicon
echo.
echo ⭐ Favicon:
%MAGICK% icon-source.png -resize 32x32 frontend\public\favicon.ico
echo    ✅ favicon.ico (32x32)

REM Maskable icons
echo.
echo 🎭 Maskable Icons (Android Adaptive):
%MAGICK% icon-source.png -resize 192x192 -background none -gravity center frontend\public\icon-192-maskable.png
echo    ✅ icon-192-maskable.png (192x192)

%MAGICK% icon-source.png -resize 512x512 -background none -gravity center frontend\public\icon-512-maskable.png
echo    ✅ icon-512-maskable.png (512x512)

echo.
echo ✅ Icon generation complete!
echo.
echo 📋 Summary:
echo    - PWA: frontend\public\
echo    - Android: mobile\assets\
echo    - Favicon: frontend\public\favicon.ico
echo.
echo 🚀 Next steps:
echo    1. Review generated icons
echo    2. Test on devices
echo    3. Upload to GitHub
echo    4. Deploy!
echo.
pause
