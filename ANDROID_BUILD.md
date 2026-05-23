# Android APK Build Guide for Cinemo

## Build the Android APK

This guide walks you through building a production-ready APK file for Android users.

### Prerequisites

1. **Node.js 16+** and npm installed
2. **Java Development Kit (JDK) 11+** installed
3. **Android SDK** (via Android Studio recommended)
4. Expo CLI: `npm install -g eas-cli`
5. Expo account (free at https://expo.dev)

### Option 1: Build with EAS (Recommended - Easiest)

#### Step 1: Setup Expo Account

```bash
# Login to Expo
eas login

# Or create account at https://expo.dev
```

#### Step 2: Configure EAS Project

```bash
cd mobile

# Initialize EAS for your project
eas build:configure
```

This creates/updates `eas.json` with build configuration.

#### Step 3: Build APK

```bash
# Build Android APK
eas build --platform android

# Build for testing (smaller size)
eas build --platform android --profile preview

# Build for production
eas build --platform android --profile production
```

**Wait time**: 10-30 minutes

The APK will be built in the cloud and a download link provided.

#### Step 4: Download & Install

```bash
# Download APK when build completes
# Transfer to phone via:
# - Email
# - AirDrop
# - Android File Transfer
# - Cloud Storage

# Install on Android device
# Open file manager → Tap APK → Install
```

---

### Option 2: Build Locally (Advanced)

#### Step 1: Install Dependencies

```bash
# Install Android SDK build tools
# Use Android Studio SDK Manager or:

# On Windows (with Android Studio):
# SDK Manager → API Levels 31-34
#            → Build Tools 33.0.0+
#            → Android Emulator

# Set ANDROID_HOME environment variable
set ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\sdk
```

#### Step 2: Generate Release Keystore

```bash
cd mobile

# Create signing key (first time only)
keytool -genkey -v -keystore my-release-key.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias

# Enter password (remember this!)
# Fill in certificate details
```

**Store the keystore file safely!** You'll need it for future updates.

#### Step 3: Configure Build

Create `android/local.properties`:
```
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\sdk
```

#### Step 4: Build APK

```bash
# From mobile directory
expo prebuild --clean

cd android
./gradlew assembleRelease

# APK will be in android/app/build/outputs/apk/release/
```

#### Step 5: Sign APK

```bash
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
  -keystore my-release-key.keystore \
  android/app/build/outputs/apk/release/app-release-unsigned.apk \
  my-key-alias
```

---

### Distribution

#### 1. Direct Download (Your Website)

```html
<!-- Add to your website -->
<a href="https://yourserver.com/cinemo.apk" download>
  Download Cinemo for Android
</a>
```

#### 2. Google Play Store (Recommended)

```bash
# Requires:
# - Google Play Developer Account ($25 one-time)
# - Signed APK/AAB
# - App store listing (screenshots, description)
# - Privacy policy

# Build AAB (Android App Bundle) for Play Store
expo prebuild --clean
cd android
./gradlew bundleRelease

# Upload AAB to Google Play Console
# - Create app
# - Upload AAB
# - Fill in store listing
# - Submit for review (~2 hours to days)
```

#### 3. Alternative App Stores

- **F-Droid** (Open source apps) - Free
- **Amazon Appstore** - Developer program
- **Samsung Galaxy Store** - for Samsung devices
- **APK hosting sites** - Less recommended

---

## Testing Before Release

### On Emulator

```bash
# Start Android emulator first via Android Studio

# Then in mobile directory:
npm run android

# Or with Expo:
eas build --platform android --profile development
# Scan QR code with Expo Go app
```

### On Real Device

```bash
# Via USB:
# 1. Enable USB Debugging on phone
# 2. Connect phone via USB
# 3. npm run android

# Via QR Code (Wireless):
npm run android
# Scan QR in Expo Go app
```

### Testing Checklist

- [ ] App launches without errors
- [ ] Login/Register works
- [ ] Search functionality works
- [ ] Video playback works
- [ ] Watchlist saves progress
- [ ] Theme toggle works
- [ ] Works offline (cached content)
- [ ] Navigation is smooth
- [ ] No memory leaks (test ~30 min)

---

## Troubleshooting

### Build Fails with "Build not found"

```bash
# Check build status
eas build:list

# View build logs
eas build:view <build-id>

# Retry build
eas build --platform android --clean
```

### APK Install Fails

```
Error: "App not installed"
```

**Solutions**:
- Check device has 50MB+ free space
- Ensure Android version 6.0+ (API 23+)
- Try from file manager instead of download
- Clear app cache: Settings → Apps → Cinemo → Clear Cache

### App Crashes on Launch

```bash
# View device logs
adb logcat

# Ensure backend API is accessible
# Check .env and network connectivity
```

### Keystore Lost/Forgotten

**For App Store Updates**:
You MUST use the same keystore. If lost, you cannot update the app.

**Solution**: Use different package name, rebuild fresh app.

---

## File Sizes

- **APK**: ~40-60 MB
- **AAB (Play Store)**: ~30-40 MB (optimized per device)

## APK vs AAB

| Feature | APK | AAB |
|---------|-----|-----|
| Installation | Direct | Play Store only |
| Size | ~60 MB | ~30 MB (per device) |
| Optimization | Manual | Automatic |
| Supported | All devices | Android 5.0+ |

---

## Release Checklist

- [ ] App version updated (package.json + app.json)
- [ ] All features tested
- [ ] Privacy policy ready
- [ ] Screenshots prepared (5+ at different resolutions)
- [ ] Store description written
- [ ] Signing key backed up
- [ ] Build tested on multiple devices
- [ ] API endpoints working
- [ ] Service worker caching enabled
- [ ] Performance optimized

---

## Next Steps

1. **Test**: Run on device/emulator
2. **Iterate**: Fix bugs and improve
3. **Release**: Distribute via Play Store or direct download
4. **Monitor**: Track crashes and feedback
5. **Update**: Push new versions as needed

---

## Resources

- [EAS Build Documentation](https://docs.expo.dev/build/setup/)
- [Google Play Console](https://play.google.com/console)
- [Android Developer Guide](https://developer.android.com/)
- [React Native Guide](https://reactnative.dev/docs/signed-apk)

---

## Quick Command Reference

```bash
# Setup
eas login
cd mobile

# Build for testing
eas build --platform android --profile preview

# Build for release
eas build --platform android --profile production

# Check status
eas build:list
eas build:view <build-id>

# Local build
expo prebuild --clean
cd android && ./gradlew assembleRelease

# Test locally
npm run android
```

Need help? Check logs with `adb logcat` or consult EAS documentation.
