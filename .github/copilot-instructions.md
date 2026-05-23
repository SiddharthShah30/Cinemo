# Cinemo Project Instructions

This is a cross-platform streaming webapp with backend API, React web app, React Native mobile app, and Electron desktop application.

## Project Setup Status

- [x] Directory structure created
- [ ] Backend setup
- [ ] Frontend setup  
- [ ] Mobile setup
- [ ] Desktop setup
- [ ] Database configuration
- [ ] Environment variables configured
- [ ] All dependencies installed
- [ ] Project compiled and tested

## Technology Stack

- **Backend**: Node.js 16+, Express.js, PostgreSQL, JWT Auth
- **Frontend**: React, TypeScript, Tailwind CSS
- **Mobile**: React Native with Expo
- **Desktop**: Electron
- **APIs**: ShowBox API integration, Vidking Player embedding

## Key Files

- `/backend` - Express REST API server
- `/frontend` - React web application  
- `/mobile` - React Native app with Expo
- `/desktop` - Electron wrapper for desktop
- `/.env.example` - Environment variable template

## Development Commands

```bash
# Install all dependencies
npm run setup

# Development mode (backend + frontend)
npm run dev

# Individual services
npm run backend:dev    # API server on :5000
npm run frontend:dev   # Web app on :3000
npm run mobile:dev     # Mobile development
npm run desktop:dev    # Desktop app

# Production builds
npm run frontend:build
npm run mobile:build
npm run desktop:build
```

## Database Setup

PostgreSQL required. Run:
```bash
createdb cinemo_db
npm run migrations --workspace=backend
```

## Design System

All interfaces follow **Bauhaus principles**:
- Minimalist design with geometric shapes
- Strict grid alignment (4px/8px)
- Simple sans-serif typography
- Primary accent color + grayscale palette
- Dark/Light theme support

## Next Steps

1. Configure backend (database, API routes)
2. Build frontend components with Bauhaus design
3. Set up mobile app with Expo
4. Configure Electron desktop wrapper
5. Integrate ShowBox API for content discovery
6. Implement Vidking Player for streaming
7. Add user authentication and database
8. Deploy to production
