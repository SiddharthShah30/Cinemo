# Cinemo Mobile App

React Native mobile application for iOS and Android using Expo.

## Setup

```bash
npm install
npx expo start
```

Then:
- Press `i` for iOS
- Press `a` for Android
- Or use Expo Go app on your phone

## Features

- Native iOS/Android performance
- Same Bauhaus design system as web
- Offline watchlist access
- Push notifications (coming soon)
- Offline download support (coming soon)

## Building

### iOS
```bash
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

## Project Structure

```
app/
├── (tabs)/
│   ├── _layout.js     # Navigation
│   ├── index.js       # Home
│   ├── search.js      # Search
│   ├── watchlist.js   # Watchlist
│   └── profile.js     # Profile
└── _layout.js         # Root layout
```

## Technologies

- React Native
- Expo
- Expo Router
- AsyncStorage
- Axios
