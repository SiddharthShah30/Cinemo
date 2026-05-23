# App Icon Setup Guide

## Quick Start

### 1. Create Base Icon

**Use an icon design tool:**
- Figma (free)
- Adobe XD
- Sketch
- Online tools: pixlr.com, photopea.com

**Requirements:**
- Size: 512×512 pixels (minimum)
- Format: PNG with transparent background
- Style: Match Cinemo's Bauhaus design
  - Minimalist geometric shapes
  - Use primary accent color (#3B82F6)
  - Solid color or simple gradients
  - No text overlay

### 2. Generate All Sizes

**On Linux/macOS:**
```bash
./generate-icons.sh
```

**On Windows:**
```cmd
generate-icons.bat
```

This automatically creates:
- ✅ PWA icons (192px, 512px)
- ✅ Android icons (1024px, adaptive)
- ✅ Favicon (32px)
- ✅ Maskable icons (for adaptive Android)

### 3. What Gets Generated

```
frontend/public/
├── icon-192.png              # PWA homescreen
├── icon-512.png              # PWA splash screen
├── icon-96.png               # PWA shortcuts
├── icon-192-maskable.png     # Android adaptive (safe zone)
├── icon-512-maskable.png     # Android adaptive (safe zone)
└── favicon.ico               # Browser tab

mobile/assets/
├── icon.png                  # Android app icon
└── adaptive-icon.png         # Android adaptive icon
```

---

## Manual Method (If Script Fails)

### Using Online Tools

**Option 1: Favicon Generator**
- Visit: https://realfavicongenerator.net
- Upload icon-source.png (512px)
- Download all sizes
- Copy to frontend/public/

**Option 2: ImageMagick Online**
```bash
# Install ImageMagick (if not already)
# macOS: brew install imagemagick
# Ubuntu: sudo apt-get install imagemagick
# Windows: choco install imagemagick

# Manual resize commands:
magick icon-source.png -resize 192x192 icon-192.png
magick icon-source.png -resize 512x512 icon-512.png
magick icon-source.png -resize 32x32 favicon.ico
```

**Option 3: Python Script**
```bash
# Install Pillow
pip install Pillow

# Run:
python generate_icons.py
```

---

## Example Icon Design (Bauhaus Style)

Create a simple icon using geometric shapes:

```
┌─────────────────┐
│   Accent Color  │
│   (Blue #3B82)  │
│                 │
│    ▮▮▮ ▮▮▮     │  Play symbol or
│    ▮▮▮ ▮▮▮     │  geometric pattern
│                 │
│  Transparent bg │
└─────────────────┘
```

### Quick Design in Figma

1. Create 512×512 frame
2. Add background: transparent
3. Add shapes:
   - Rectangle: #3B82F6 (200×200 centered)
   - Circle or triangle for play symbol
4. Export as PNG
5. Run generate-icons script

---

## Testing Icons

### Before Deploying

1. **Check PWA manifest:**
   ```bash
   # Open frontend/public/manifest.json
   # Verify icon paths exist
   ```

2. **Test on device:**
   - iPhone: Open Safari → Add to Home Screen (check icon quality)
   - Android Chrome: Open app → Menu → Install (check appearance)
   - Windows Edge: Menu → Apps → Install app (check taskbar icon)

3. **Verify favicon:**
   - Open http://localhost:3000
   - Check browser tab for icon
   - Should appear in bookmarks

### Common Issues

**Icons blurry:**
- Ensure source is 512×512 minimum
- Use vector format if possible
- Avoid pixelated designs

**Transparent background lost:**
- Export as PNG (not JPG)
- Ensure transparency in original file

**Icon not showing:**
- Clear browser cache (Ctrl+Shift+Del)
- Check manifest.json paths
- Verify Service Worker updated

---

## Icon Resources

**Inspiration:**
- [Google Play Store icons](https://play.google.com/store/apps)
- [App Store icons](https://apps.apple.com)
- [Dribbble design icons](https://dribbble.com)
- [Bauhaus Design](https://en.wikipedia.org/wiki/Bauhaus)

**Tools:**
- **Design:** Figma, Adobe XD, Sketch
- **Generation:** Real Favicon Generator, ImageMagick
- **Optimization:** TinyPNG, ImageOptim

---

## File Locations After Generation

✅ **All icons ready for:**
- App stores (Google Play, Apple)
- PWA installation
- Web browsers
- Mobile home screens
- Desktop shortcuts

Everything is configured in:
- `frontend/public/manifest.json`
- `mobile/app.json`
- `frontend/public/index.html`

---

## Next Steps

1. ✅ Generate icons (script handles it)
2. ✅ Verify icons display correctly
3. ✅ Commit to GitHub
4. ✅ Deploy frontend with icons
5. ✅ Test installation on devices

**Done!** Your app is ready to distribute! 🚀
