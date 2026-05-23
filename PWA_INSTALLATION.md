# PWA Installation Guide - iOS, Windows & Linux

Cinemo is now a **Progressive Web App (PWA)** that works like a native app on all devices!

## What is a PWA?

A Progressive Web App:
- ✅ Works on all devices (phone, tablet, desktop)
- ✅ Installs like a native app
- ✅ Works offline with cached content
- ✅ Fast and smooth performance
- ✅ No app store approval needed
- ✅ Automatic updates when online

---

## Installation Guide by Device

### 📱 iPhone/iPad (iOS 15+)

#### Step 1: Open Cinemo in Safari

1. Open **Safari** browser
2. Go to `https://yourdomain.com` (your Cinemo server)
3. Wait for page to fully load

#### Step 2: Add to Home Screen

1. Tap the **Share** button (square with arrow)
2. Scroll down and tap **"Add to Home Screen"**
3. Name: Keep as **"Cinemo"** (or customize)
4. Tap **"Add"** in top-right corner

#### Step 3: Launch App

- Find Cinemo icon on your home screen
- Tap to launch (looks like native app)
- Bookmark for easy access

**Features on iOS**:
- ✅ Full-screen app experience
- ✅ Offline browsing with cached content
- ✅ Search, watchlist, progress tracking
- ✅ Fast performance
- ℹ️ Note: Video streaming still requires network

---

### 💻 Windows 10/11

#### Method 1: Microsoft Edge (Recommended)

1. **Open Cinemo** in Edge
   - Go to `https://yourdomain.com`

2. **Install App**
   - Click the **+** icon (top-right) "Install this site as an app"
   - Or: Menu (⋯) → Apps → "Install this site as an app"
   - Click **"Install"**

3. **Launch App**
   - Opens in standalone window (no address bar)
   - Adds to Start Menu
   - Pin to taskbar for quick access

#### Method 2: Chrome/Brave Browser

1. **Open Cinemo** in Chrome
   - Go to `https://yourdomain.com`

2. **Install App**
   - Click the **⊕** icon in address bar
   - Or: Menu (⋮) → More tools → "Create shortcut"
   - Check "Open as window"
   - Click **"Create"**

3. **Launch App**
   - Find in Start Menu or desktop shortcut
   - Runs in own window (no browser UI)

**Features on Windows**:
- ✅ Standalone application window
- ✅ App appears in Start Menu & taskbar
- ✅ Keyboard shortcuts work
- ✅ Dark/Light mode follows system settings
- ✅ Offline access with service worker
- ✅ ~50 MB disk space used

---

### 🐧 Linux (Ubuntu, Fedora, etc.)

#### Method 1: Chrome/Chromium

```bash
# 1. Open Cinemo in Chrome/Chromium
# Go to https://yourdomain.com

# 2. Install via menu
# Menu (⋮) → More tools → "Create shortcut"
# Check "Open as window"
# Click "Create"

# 3. Launch
# Open Activities → search "Cinemo"
# Or use: chromium --app="https://yourdomain.com"
```

#### Method 2: Firefox

```bash
# Firefox PWA support is limited
# Use Chrome/Chromium or bookmark for quick access

# Create bookmark
# Ctrl+D to bookmark
# Name: "Cinemo"
# Access from Bookmarks Toolbar
```

#### Method 3: Command Line

```bash
# Create application launcher
cat > ~/.local/share/applications/cinemo.desktop << EOF
[Desktop Entry]
Version=1.0
Type=Application
Name=Cinemo
Comment=Stream movies and TV shows
Exec=google-chrome --app=https://yourdomain.com
Icon=media-video
Categories=Multimedia;Video;
EOF

# Make executable
chmod +x ~/.local/share/applications/cinemo.desktop

# Now appears in application menu
```

**Features on Linux**:
- ✅ Runs as standalone app
- ✅ Integrated with desktop environment
- ✅ Keyboard shortcuts
- ✅ Offline functionality
- ✅ System theme integration

---

### 🔧 Android Phones (Alternate to APK)

#### Method 1: Chrome/Edge Browser

1. **Open Cinemo** in Chrome or Edge
   - Navigate to `https://yourdomain.com`

2. **Install App**
   - Browser shows install prompt
   - Or: Menu (⋮) → "Install app"
   - Tap **"Install"**

3. **Launch App**
   - Appears on home screen
   - Tap icon to open
   - No app store needed!

#### Method 2: Add to Home Screen

1. **In any mobile browser**
   - Open `https://yourdomain.com`
   - Open browser menu
   - Tap **"Add to home screen"** or **"Install app"**
   - Customize name if desired
   - Tap **"Add"**

2. **Access from home screen**
   - Icon appears alongside other apps
   - Launch by tapping

---

## Usage Tips

### 🔄 Offline Access

Cinemo automatically caches content:
- **First visit**: App caches essential files (~10 MB)
- **Offline**: Cached movies/shows available
- **Content**: Watch history and watchlist work offline
- **Search**: Limited offline (requires previous search)

### 🔃 Updates

The app automatically updates:
- Checks for updates every 60 seconds
- Downloads in background
- Prompts to refresh when new version available
- Updates happen seamlessly

### 💾 Storage

- **Minimum**: 50 MB free space
- **Recommended**: 200 MB+ for smooth caching
- **Watchlist**: Syncs across all your devices

### ⌨️ Keyboard Shortcuts

- `Ctrl/Cmd + K`: Focus search
- `Escape`: Close modals
- `Tab`: Navigate elements
- `/`: Quick search (when focused)

### 🎨 Themes

- **Auto**: Follows system dark/light setting
- **Manual**: Toggle in Profile → Settings
- **Colors**: Customize accent color

---

## Troubleshooting

### "Install option not showing"

**Solution**:
- Ensure you're on HTTPS (not HTTP)
- Wait for page to fully load
- Check browser supports PWA:
  - ✅ Chrome 51+
  - ✅ Edge 79+
  - ✅ Firefox 92+
  - ✅ Safari 15.1+ (iOS/macOS)
  - ✅ Samsung Internet 5+

### "App won't load offline"

**Solution**:
- Visit app while online first (builds cache)
- Check internet connection for first visit
- Service worker needs HTTPS
- Clear browser cache if issues persist:
  ```
  Settings → Privacy → Clear browsing data → Cached images/files
  ```

### "Videos won't play"

**Solution**:
- Video streaming requires internet connection
- Check your network speed
- Try lower video quality
- Clear app cache: Settings → Profile → Clear Cache

### "Can't login"

**Solution**:
- Ensure backend API is running
- Check API URL in Settings
- Check browser console for errors:
  - Right-click → Inspect
  - Console tab
  - Check for error messages

### "App crashes frequently"

**Solution**:
- Clear app data:
  - iOS: Settings → Safari → Clear History & Website Data
  - Windows: App → Settings → Clear browsing data
  - Android: Settings → Apps → Cinemo → Clear Cache
- Reinstall app
- Check system resources (RAM, disk space)

### "Dark mode not working"

**Solution**:
- Manual override in Profile → Settings
- Check system theme in OS settings
- Try force refresh: `Ctrl+Shift+R`
- Clear localStorage: Dev tools → Application → Clear All

---

## Comparison: PWA vs Native vs Browser

| Feature | PWA | Native App | Browser |
|---------|-----|-----------|---------|
| **Installation** | Quick | App Store | None |
| **Disk Space** | ~50 MB | ~100 MB+ | None |
| **Offline** | ✅ Partial | ✅ Full | ❌ No |
| **Updates** | Automatic | Manual | Automatic |
| **Performance** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Cross-platform** | ✅ All | ❌ Platform-specific | ✅ All |
| **App Store** | ❌ No | ✅ Yes | N/A |
| **URL Bar** | ❌ Hidden | N/A | ✅ Visible |

---

## Performance Optimization

### Battery Usage

- **Reduces**: ~30% less battery than browser tabs (no tab overhead)
- **Tips**:
  - Disable video autoplay in settings
  - Use light theme in bright environments
  - Close app when not in use

### Data Usage

- **First load**: ~5-10 MB
- **Subsequent loads**: ~1-2 MB (cached)
- **Streaming**: Depends on video quality selected
- **Tips**:
  - Use lower quality on mobile networks
  - Cache content while on Wi-Fi
  - Enable offline mode when available

### Speed

- **Load time**: <1 second (cached)
- **Navigation**: Instant between pages
- **Video playback**: 2-3 seconds buffer
- **Tips**:
  - Video quality affects startup time
  - Higher bandwidth = faster streaming
  - Consider WiFi for 4K

---

## Security & Privacy

✅ **What's Protected**:
- All traffic encrypted (HTTPS)
- Login tokens stored securely
- Password never transmitted in plain text
- Cookies secure & HttpOnly

⚠️ **What to Know**:
- Service worker caches pages locally
- Clear app data when switching devices
- Don't use on shared/public devices
- Use strong password for account

---

## Uninstall

### iOS
- Long-press app icon
- Tap "Remove App"
- Tap "Remove from Home Screen"

### Windows
- Right-click app icon/Start Menu
- Click "Uninstall"
- Or: Settings → Apps → Apps & features → Cinemo → Uninstall

### Linux
- Remove from Applications menu
- Or: Delete `~/.local/share/applications/cinemo.desktop`

### Android
- Long-press app icon
- Tap "Uninstall"
- Or: Settings → Apps → Cinemo → Uninstall

---

## Advanced

### Manual Service Worker Update

```javascript
// In browser console (F12)
if (navigator.serviceWorker) {
  navigator.serviceWorker.getRegistrations().then(regs => {
    regs.forEach(reg => reg.unregister());
  });
}
// Reload page
```

### Clear All Cache

```javascript
// Browser console
caches.keys().then(names => {
  names.forEach(name => caches.delete(name));
});
// Reload page
```

### Check PWA Status

```javascript
// Browser console
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistration().then(reg => {
    console.log('Service Worker:', reg ? 'Active' : 'Not active');
  });
}

console.log('PWA Capable:', 'serviceWorker' in navigator && 'caches' in window);
```

---

## Support & Issues

📧 **Questions?**
- Check this guide first
- Review [PWA Documentation](https://web.dev/progressive-web-apps/)
- Contact support: support@cinemo.app
- GitHub Issues: [Report a bug](https://github.com/yourusername/cinemo/issues)

---

## Summary

| Device | Method | Installation Time |
|--------|--------|-------------------|
| **iPhone/iPad** | Safari → Add to Home Screen | <1 minute |
| **Windows** | Edge/Chrome → Install | <1 minute |
| **Linux** | Chrome → Install | <1 minute |
| **Android** | Browser → Install or [APK](ANDROID_BUILD.md) | <1 minute |

**Get started**: Open https://yourdomain.com in your browser and tap "Install"! 🚀
