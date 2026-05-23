# Cinemo Development Setup Guide

This guide will help you set up the complete Cinemo streaming platform locally.

## Prerequisites

- **Node.js** 16+ and npm
- **PostgreSQL** 12+
- **Git**
- **Docker** (optional, for easy setup)

## Quick Start with Docker

### 1. Start all services
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port 5432
- Backend API on port 5000
- Frontend on port 3000

### 2. Run database migrations
```bash
docker exec cinemo-backend npm run migrations
```

### 3. Access the application
- **Web App**: http://localhost:3000
- **Backend API**: http://localhost:5000/health
- **Database**: localhost:5432 (psql -U postgres -d cinemo_db)

---

## Manual Setup

### Step 1: Clone and Install

```bash
git clone <repo-url>
cd cinemo

# Install all dependencies
npm run setup
```

### Step 2: Configure Environment

Create `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your settings:
```
BACKEND_PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_this
DB_HOST=localhost
DB_PORT=5432
DB_NAME=cinemo_db
DB_USER=postgres
DB_PASSWORD=postgres_password
REACT_APP_API_URL=http://localhost:5000
```

### Step 3: Database Setup

Create PostgreSQL database:
```bash
createdb cinemo_db
```

Or using psql:
```bash
psql -U postgres -c "CREATE DATABASE cinemo_db;"
```

Run migrations:
```bash
npm run migrations --workspace=backend
```

### Step 4: Start Services

**Terminal 1 - Backend API:**
```bash
npm run backend:dev
```

Server runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
npm run frontend:dev
```

App opens on http://localhost:3000

### Step 5: Create a Test Account

Once the app is running, click "Sign Up" and create an account.

---

## Running Individual Services

### Backend Only
```bash
npm run backend:dev
```

### Frontend Only
```bash
npm run frontend:dev
```

### Mobile (React Native)
```bash
npm run mobile:start
```

Press `i` for iOS or `a` for Android in Expo CLI.

### Desktop (Electron)
```bash
npm run desktop:dev
```

---

## Project Structure

```
cinemo/
├── backend/           # Express API server
│   ├── src/
│   │   ├── index.js           # Main app
│   │   ├── db/                # Database
│   │   └── routes/            # API endpoints
│   └── package.json
├── frontend/          # React web app
│   ├── src/
│   │   ├── pages/             # Page components
│   │   ├── components/        # Reusable components
│   │   └── api/               # API client
│   └── package.json
├── mobile/            # React Native app
│   ├── app/                   # Expo Router screens
│   └── package.json
├── desktop/           # Electron app
│   ├── public/
│   │   └── electron.js        # Electron main process
│   └── package.json
├── .env.example       # Environment variables template
├── docker-compose.yml # Docker Compose setup
└── package.json       # Root workspace
```

---

## Key Commands

### Setup & Installation
```bash
npm run setup              # Install all dependencies
npm run dev              # Start backend + frontend
```

### Backend
```bash
npm run backend:dev       # Development mode with hot reload
npm run backend:prod      # Production mode
npm run migrations --workspace=backend  # Run DB migrations
```

### Frontend
```bash
npm run frontend:dev      # Development server
npm run frontend:build    # Production build
```

### Mobile
```bash
npm run mobile:start      # Start Expo dev server
npm run mobile:android    # Run on Android emulator
npm run mobile:ios        # Run on iOS simulator
npm run mobile:build      # Build for deployment
```

### Desktop
```bash
npm run desktop:dev       # Development mode
npm run desktop:build     # Create installers
```

---

## API Integration

The backend integrates with:

1. **ShowBox API** - Content discovery and search
   - Base: `https://mbpapi.shegu.net/api/api_client/index/`
   - Used for: Search, trending, recommendations

2. **Vidking Player** - Video playback
   - Embedded via iFrame
   - Supports movies and TV shows
   - Quality selection (480p, 720p, 1080p, 4K)

3. **PostgreSQL** - User data storage
   - User accounts
   - Watchlist
   - Watch history
   - Ratings

---

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change in .env
BACKEND_PORT=5001
```

### Database Connection Error
```bash
# Verify PostgreSQL is running
psql -U postgres

# Check credentials in .env
# Ensure database exists
psql -U postgres -d cinemo_db
```

### Dependencies Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm run setup
```

### Module Not Found
```bash
# Make sure you're in correct directory
cd cinemo

# Install workspace dependencies
npm install --workspaces
```

---

## Deployment

### Frontend (Static Hosting)
```bash
npm run frontend:build
# Upload build/ folder to Vercel, Netlify, or AWS S3
```

### Backend (Node.js Server)
```bash
# Build production version
NODE_ENV=production npm run backend:prod

# Or use Docker
docker build -t cinemo-backend:latest ./backend
docker run -p 5000:5000 cinemo-backend:latest
```

### Mobile (iOS/Android)
```bash
# Build with EAS
eas build --platform ios --auto-submit
eas build --platform android
```

### Desktop (Windows/Linux)
```bash
npm run desktop:build
# Creates installers in dist/ folder
```

---

## Development Tips

### Code Quality
- **Frontend**: Uses React best practices and Bauhaus design
- **Backend**: Express.js with proper error handling
- **Mobile**: React Native with native performance
- **Desktop**: Electron with desktop UX

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/awesome-feature

# Commit changes
git commit -m "Add awesome feature"

# Push and create PR
git push origin feature/awesome-feature
```

### Environment Management
- `.env.example` - Template with defaults
- `.env` - Your local configuration (git ignored)
- `.env.production` - Production settings

---

## Next Steps

1. ✅ **Setup**: Complete the installation above
2. 📝 **Configure**: Edit `.env` with your settings
3. 🚀 **Run**: Start the services
4. 🔐 **Test**: Create account and test features
5. 🎨 **Customize**: Update colors and branding
6. 📦 **Deploy**: Push to your servers

---

## Support & Resources

- **ShowBox API**: https://github.com/zainulnazir/showbox-febbox-api
- **Vidking Player**: https://www.vidking.net/#documentation
- **React**: https://react.dev
- **React Native**: https://reactnative.dev
- **Electron**: https://www.electronjs.org
- **Expo**: https://expo.dev

---

**Happy streaming!** 🎬
