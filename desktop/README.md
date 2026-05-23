# Cinemo Desktop App

Electron-based desktop application for Windows and Linux.

## Setup

```bash
npm install
npm run dev
```

## Building

### Windows
```bash
npm run build
```

Creates `.exe` installer and portable executable.

### Linux
```bash
npm run build
```

Creates AppImage and `.deb` package.

## Features

- Native desktop experience
- Uses same React frontend as web
- System-level integration
- Auto-update support (coming soon)
- Offline mode (coming soon)

## Architecture

The desktop app wraps the React frontend with Electron, providing:
- Window management
- System tray (coming soon)
- Native notifications (coming soon)
- Keyboard shortcuts

## Distribution

- **Windows**: NSIS installer + portable exe
- **Linux**: AppImage + deb package
- **macOS**: DMG (coming soon)

## Technologies

- Electron
- React (same as web app)
- Electron Builder (packaging)
