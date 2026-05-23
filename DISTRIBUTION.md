# Distribution Guide - APK, PWA, and Web App

## Overview

Cinemo can be distributed in 3 ways:

| Method | Platforms | Installation | Users |
|--------|-----------|--------------|-------|
| **APK** | Android only | Direct download or Google Play | Mobile-first users |
| **PWA** | iOS, Windows, Linux, Android | Browser → Install app | All platforms |
| **Web** | All devices | Browser access | Simple users |

---

## 1. Android APK Distribution

### For Android Users Only

**Build APK**:
```bash
cd mobile
eas build --platform android
# Download APK when build completes
```

**Distribution Methods**:

**Option A: Google Play Store** (Recommended)
- Upload to [Google Play Console](https://play.google.com/console)
- Reaches 2+ billion Android users
- Automatic updates
- Requires: Developer account ($25)
- Setup time: 2-4 hours

**Option B: Direct Download**
- Host APK on your server
- Users: `Menu → Download → Cinemo.apk → Install`
- Quick setup (minutes)
- No updates needed (manual by users)

**Option C: GitHub Releases**
```bash
# Upload APK to GitHub releases
# Users download from release page
```

See [ANDROID_BUILD.md](./ANDROID_BUILD.md) for detailed instructions.

---

## 2. PWA (Progressive Web App) - Recommended for Most Users

### Works on ALL Platforms

**iOS, iPadOS, Android, Windows, Linux, macOS**

### Setup PWA

**Already configured!** The PWA is ready. Just deploy the frontend.

**Key files**:
- ✅ `manifest.json` - App metadata
- ✅ `service-worker.js` - Offline caching
- ✅ `index.html` - PWA meta tags
- ✅ `browserconfig.xml` - Windows tiles

### Deploy Frontend

```bash
# Build production version
cd frontend
npm run build

# Upload 'build' folder to your hosting:
# - Vercel (recommended)
# - Netlify
# - AWS S3 + CloudFront
# - Your own server (nginx/apache)
# - GitHub Pages
```

### User Installation

Users simply:
1. Visit `https://yourdomain.com`
2. Browser shows "Install app" prompt
3. Click install
4. App appears on home screen/start menu
5. Tap to launch (works like native app)

**Supported browsers**:
- ✅ Chrome 51+
- ✅ Edge 79+
- ✅ Firefox 92+
- ✅ Safari 15.1+ (iOS)
- ✅ Samsung Internet 5+

See [PWA_INSTALLATION.md](./PWA_INSTALLATION.md) for user guide.

---

## 3. Web App - Simple Browser Access

### No Installation Needed

Users visit `https://yourdomain.com` in any browser.

Works everywhere:
- Phones (iOS/Android)
- Tablets
- Desktops
- Laptops

**No app store needed!**

---

## Deployment Options

### Option 1: Vercel (Easiest)

```bash
# 1. Push to GitHub
git push origin main

# 2. Connect to Vercel
# Visit vercel.com → New Project → Select cinemo-frontend

# 3. Auto-deployed on every push
# PWA works out of the box
```

### Option 2: Netlify

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Deploy
cd frontend
netlify deploy --prod --dir=build

# 3. Configure domain
# In Netlify dashboard → Domain settings
```

### Option 3: AWS S3 + CloudFront

```bash
# 1. Build frontend
cd frontend && npm run build

# 2. Upload to S3
aws s3 sync build/ s3://cinemo-bucket/

# 3. CloudFront CDN for speed
# Creates cached version at edge locations
```

### Option 4: Self-Hosted (Your Server)

```bash
# 1. Build frontend
cd frontend && npm run build

# 2. Copy to server
scp -r build/* user@server:/var/www/cinemo/

# 3. Configure nginx/apache
# Serve from /var/www/cinemo
# Enable HTTPS (required for PWA)

# 4. Start backend
docker run -d cinemo-backend:latest
```

### Option 5: Docker Compose (All-in-One)

```bash
# Already configured!
docker-compose up -d

# Access:
# - Frontend: http://localhost:3000
# - Backend: http://localhost:5000
# - Database: localhost:5432
```

---

## Complete Distribution Checklist

### Before Launch

- [ ] Test APK on real Android device
- [ ] Test PWA on iOS device
- [ ] Test PWA on Windows
- [ ] Test PWA on Linux
- [ ] Test offline functionality
- [ ] Test video playback
- [ ] Check all links work
- [ ] Verify SSL certificate (HTTPS required)

### Backend Setup

- [ ] Database migrations run
- [ ] Environment variables set
- [ ] API endpoints working
- [ ] CORS configured
- [ ] Rate limiting enabled
- [ ] Backup strategy in place

### Frontend Setup

- [ ] Build runs without errors
- [ ] Service worker registered
- [ ] Manifest.json valid
- [ ] Icons optimized
- [ ] Loading screens ready
- [ ] Error pages configured

### Marketing

- [ ] Download links ready
- [ ] Instructions written
- [ ] Screenshots prepared
- [ ] Social media posts ready
- [ ] Email campaign ready
- [ ] Help documentation ready

### Security

- [ ] HTTPS enabled everywhere
- [ ] JWT secrets configured
- [ ] Database credentials secured
- [ ] API keys protected
- [ ] CORS restricted to your domain
- [ ] Rate limiting configured
- [ ] Backup automated

---

## Quick Start Commands

```bash
# Build APK for Android
cd mobile
eas build --platform android

# Build PWA for web
cd frontend
npm run build
# Upload build/ to your hosting

# Run both locally
npm run dev

# Docker setup (all services)
docker-compose up -d

# Check everything works
# Open http://localhost:3000
# Sign up and test features
```

---

## Which Option Should Users Choose?

### Recommendation by Device

**🍎 iPhone/iPad**
- ✅ **Use PWA** (Safari → Add to Home Screen)
- ❌ Cannot use APK (iOS doesn't support Android apps)

**🤖 Android Phone**
- ✅ **Option 1**: [APK](./ANDROID_BUILD.md) (native app, plays store)
- ✅ **Option 2**: [PWA](./PWA_INSTALLATION.md) (web app, browser install)
- ✅ **Option 3**: Browser (no installation needed)
- 🎯 **Recommended**: APK for best performance

**🪟 Windows PC**
- ✅ **Option 1**: [PWA](./PWA_INSTALLATION.md) (Edge/Chrome install)
- ✅ **Option 2**: Browser (no installation)
- 🎯 **Recommended**: PWA for app-like experience

**🐧 Linux**
- ✅ **Option 1**: [PWA](./PWA_INSTALLATION.md) (Chrome install)
- ✅ **Option 2**: Browser (Firefox/Chrome)
- 🎯 **Recommended**: PWA for desktop integration

**💻 Web Browser** (Universal)
- ✅ Works on all devices
- ✅ No installation needed
- 🎯 **Recommended**: For trying out

---

## Support Matrix

| Feature | APK | PWA | Web |
|---------|-----|-----|-----|
| **iOS** | ❌ | ✅ | ✅ |
| **Android** | ✅ | ✅ | ✅ |
| **Windows** | ❌ | ✅ | ✅ |
| **Linux** | ❌ | ✅ | ✅ |
| **macOS** | ❌ | ✅ | ✅ |
| **Offline** | ✅ Partial | ✅ Partial | ❌ No |
| **App Store** | ✅ | ❌ | N/A |
| **Installation** | Direct | Browser | N/A |
| **Performance** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |

---

## Performance Comparison

### Load Times

- **APK**: <500ms (optimized native)
- **PWA**: 500ms-1s (first load), <200ms (cached)
- **Web**: 1-2s (first load), 500ms-1s (cached)

### Bundle Sizes

- **APK**: ~50 MB (includes everything)
- **PWA**: Built files ~2-5 MB + cached assets
- **Web**: Same as PWA (downloads on demand)

### Offline Support

- **APK**: Full offline capability
- **PWA**: Partial (cached pages + service worker)
- **Web**: No offline support

---

## User Acquisition Strategy

### Phase 1: Launch
- Start with **Web app** + **PWA** (no app store delays)
- Post download links on website
- Social media campaign

### Phase 2: Scale
- Submit **APK to Google Play** (2-3 week process)
- Promote PWA installation (1-click, no app store)
- Collect user feedback

### Phase 3: Optimize
- Monitor usage patterns
- Update based on feedback
- Push notifications for PWA users (add later)

---

## Links for Users

### Download/Install Cinemo

**Quick links to share**:
```
📱 iPhone/iPad: https://yourdomain.com (use Safari)
🤖 Android APK: https://play.google.com/store/apps/details?id=com.cinemo.app
💻 Windows: https://yourdomain.com (use Edge/Chrome)
🐧 Linux: https://yourdomain.com (use Chrome)
🌐 Web: https://yourdomain.com
```

---

## Next Steps

1. **Deploy Frontend**
   - [Choose hosting option above]
   - Set domain name
   - Enable HTTPS

2. **Deploy Backend**
   - [Use Docker option]
   - Configure database
   - Test API endpoints

3. **Build APK** (if targeting Android)
   - Follow [ANDROID_BUILD.md](./ANDROID_BUILD.md)
   - Upload to Google Play (optional)

4. **Test Everything**
   - Install PWA on all devices
   - Test APK on Android
   - Verify video streaming works
   - Check offline functionality

5. **Launch**
   - Announce on social media
   - Share download links
   - Monitor for issues
   - Update documentation

---

## Resources

- [PWA Installation Guide](./PWA_INSTALLATION.md)
- [Android APK Build Guide](./ANDROID_BUILD.md)
- [Vercel Deployment](https://vercel.com/docs)
- [Netlify Deployment](https://docs.netlify.com/)
- [AWS S3 Deployment](https://docs.aws.amazon.com/s3/)
- [Google Play Console](https://play.google.com/console)

---

**Ready to distribute?** Choose your method and follow the guide! 🚀
