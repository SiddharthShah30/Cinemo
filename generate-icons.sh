#!/bin/bash
# Icon Generator Script for Cinemo PWA & Android
# Generates all required icons from a single source image

set -e

echo "🎨 Cinemo Icon Generator"
echo "========================"

# Check if source image exists
if [ ! -f "icon-source.png" ]; then
    echo "❌ Error: icon-source.png not found!"
    echo "📸 Please create a 512x512 PNG image named 'icon-source.png'"
    echo ""
    echo "Recommended:"
    echo "- Use the Cinemo logo or app icon"
    echo "- 512x512 pixels minimum"
    echo "- PNG format with transparency"
    exit 1
fi

echo "✅ Found icon-source.png (512x512)"
echo ""

# Check for ImageMagick
if ! command -v magick &> /dev/null && ! command -v convert &> /dev/null; then
    echo "❌ ImageMagick not found!"
    echo ""
    echo "Install ImageMagick:"
    echo "  macOS:   brew install imagemagick"
    echo "  Ubuntu:  sudo apt-get install imagemagick"
    echo "  Windows: choco install imagemagick"
    echo "  Or:      https://imagemagick.org/script/download.php"
    exit 1
fi

MAGICK="magick"
if ! command -v magick &> /dev/null; then
    MAGICK="convert"
fi

echo "📦 Generating icons..."
echo ""

# Create output directories
mkdir -p frontend/public
mkdir -p mobile/assets

# PWA Icons
echo "🌐 PWA Icons:"
$MAGICK icon-source.png -resize 192x192 frontend/public/icon-192.png
echo "   ✅ icon-192.png (192x192)"

$MAGICK icon-source.png -resize 512x512 frontend/public/icon-512.png
echo "   ✅ icon-512.png (512x512)"

$MAGICK icon-source.png -resize 96x96 frontend/public/icon-96.png
echo "   ✅ icon-96.png (96x96 - shortcuts)"

# Android Icons
echo ""
echo "🤖 Android Icons:"
$MAGICK icon-source.png -resize 192x192 mobile/assets/icon.png
echo "   ✅ icon.png (192x192)"

$MAGICK icon-source.png -resize 1024x1024 mobile/assets/adaptive-icon.png
echo "   ✅ adaptive-icon.png (1024x1024)"

# Favicon
echo ""
echo "⭐ Favicon:"
$MAGICK icon-source.png -resize 32x32 frontend/public/favicon.ico
echo "   ✅ favicon.ico (32x32)"

# Maskable icons (for Android)
echo ""
echo "🎭 Maskable Icons (Android Adaptive):"
$MAGICK icon-source.png -resize 192x192 -background none -gravity center frontend/public/icon-192-maskable.png
echo "   ✅ icon-192-maskable.png (192x192)"

$MAGICK icon-source.png -resize 512x512 -background none -gravity center frontend/public/icon-512-maskable.png
echo "   ✅ icon-512-maskable.png (512x512)"

# Screenshots for PWA
echo ""
echo "📸 Screenshots (optional):"
echo "   Create manually using browser dev tools:"
echo "   - frontend/public/screenshot-540.png (540x720 - mobile)"
echo "   - frontend/public/screenshot-1280.png (1280x720 - desktop)"

echo ""
echo "✅ Icon generation complete!"
echo ""
echo "📋 Summary:"
echo "   - PWA: frontend/public/"
echo "   - Android: mobile/assets/"
echo "   - Favicon: frontend/public/favicon.ico"
echo ""
echo "🚀 Next steps:"
echo "   1. Review generated icons"
echo "   2. Test on devices"
echo "   3. Upload to GitHub"
echo "   4. Deploy!"
