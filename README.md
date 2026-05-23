# Cinemo - Cross-Platform Streaming Webapp

A modern, minimalist streaming webapp built with React, React Native, and Electron that works seamlessly on iOS, Android, Windows, and Linux.

**Features:**
- 🎬 Search and browse 50K+ movies and 25K+ TV shows
- 📱 Works on iOS, Android, Windows, and Linux
- 🎨 Minimalist Bauhaus-inspired design
- 👤 User accounts with watchlist and recommendations
- ⏱️ Watch progress tracking and resume functionality
- 🎨 Dark/Light theme with custom colors
- 🚀 Fast, optimized video streaming via Vidking Player

## Project Structure

```
cinemo/
├── backend/          # Node.js/Express API server
├── frontend/         # React web application
├── mobile/           # React Native (Expo) mobile app
├── desktop/          # Electron desktop application
├── .github/          # Configuration files
└── README.md         # This file
```

## Tech Stack

- **Backend**: Node.js, Express.js, PostgreSQL, JWT Authentication
- **Frontend**: React, TypeScript, Tailwind CSS
- **Mobile**: React Native, Expo
- **Desktop**: Electron, React
- **Video Player**: Vidking Player (embedded iframe)
- **Content Discovery**: ShowBox API

## Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- PostgreSQL 12+
- Git

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd cinemo
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Install all dependencies:
```bash
npm run setup
```

### Running the Application

#### Backend (API Server)
```bash
npm run backend:dev
```
Server runs on `http://localhost:5000`

#### Frontend (Web App)
```bash
npm run frontend:dev
```
Opens at `http://localhost:3000`

#### Mobile App (React Native)
```bash
npm run mobile:dev
```
Requires Expo Go app on your phone

#### Desktop App (Electron)
```bash
npm run desktop:dev
```
Launches the desktop application

#### Full Development Stack
```bash
npm run dev
```
Starts both backend and frontend

## Database Setup

The backend uses PostgreSQL. Create a database:

```sql
CREATE DATABASE cinemo_db;
```

Run migrations:
```bash
npm run migrations --workspace=backend
```

## API Documentation

See [backend/README.md](./backend/README.md) for detailed API endpoints.

## Architecture

### Backend
- Express.js REST API
- PostgreSQL database for user data, watchlist, watch history
- JWT-based authentication
- Integration with ShowBox API for content discovery

### Frontend (React Web)
- Single Page Application (SPA)
- TypeScript for type safety
- Responsive design with Tailwind CSS
- Bauhaus-inspired minimalist UI
- Vidking Player iframe integration

### Mobile (React Native)
- Cross-platform iOS and Android app
- Expo framework for easy deployment
- Same Bauhaus design system
- Native performance with React Native

### Desktop (Electron)
- Standalone application for Windows and Linux
- Uses the React frontend with Electron wrapper
- System tray integration
- Auto-update capability

## Design System

All interfaces follow **Bauhaus principles**:
- **Minimalism**: Remove visual clutter, focus on essential elements
- **Geometric Shapes**: Use rectangles, circles, and grids
- **Strict Grid**: Align all elements to a 4px/8px grid
- **Simple Typography**: Sans-serif fonts (Inter, Helvetica)
- **Primary Color Palette**: Black, white, with accent colors (typically primary color + 2-3 accent colors)
- **Functionality First**: Form follows function

## Color Scheme

- **Light Mode**: White background, dark text
- **Dark Mode**: #1a1a1a background, light text
- **Primary Accent**: Customizable per user preference
- **Secondary Colors**: Grayscale variations

## Features

### Search & Discovery
- Search movies and TV shows by title
- Browse by genre, rating, release date
- Trending and recommended content
- Advanced filters

### User Account
- Sign up / Login with email
- Profile customization
- Watchlist management
- Watch history tracking

### Playback
- Integrated Vidking Player
- Multiple quality options (480p, 720p, 1080p, 4K)
- Progress tracking (resume from last position)
- Subtitle support (if available)
- Next episode auto-play (TV shows)

### Experience
- Responsive design for all screen sizes
- Dark/Light theme toggle
- Custom color preferences
- Offline watchlist access (mobile)

## Development

### Adding New Features

1. Backend API endpoint (Express route)
2. Frontend components (React)
3. Mobile components (React Native)
4. Desktop components (Electron/React)

### Code Standards
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Jest for unit tests

## Deployment

### Web
```bash
npm run frontend:build
# Deploy to Vercel, Netlify, or your server
```

### Mobile
```bash
eas build --workspace=mobile --platform all
```

### Desktop
```bash
npm run desktop:build
# Creates installers for Windows and Linux
```

## Troubleshooting

### Port Already in Use
```bash
# Change port in .env or kill existing process
lsof -ti:5000 | xargs kill -9
```

### Database Connection Error
```bash
# Verify PostgreSQL is running and credentials in .env are correct
psql -U postgres -d cinemo_db
```

### Module Not Found
```bash
# Reinstall dependencies
npm run setup
```

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues and questions:
- GitHub Issues
- Email support
- Community Discord

## Roadmap

- [ ] Live chat integration for community
- [ ] Social features (follow, share)
- [ ] Advanced recommendations (ML-based)
- [ ] Offline download support
- [ ] Parental controls
- [ ] Multi-profile support
- [ ] Chromecast/Airplay support

---

Built with ❤️ for streaming enthusiasts
