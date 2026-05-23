# Cinemo Frontend

React-based web application for Cinemo streaming platform.

## Setup

```bash
npm install
npm start
```

Opens at `http://localhost:3000`

## Building

```bash
npm run build
```

Creates optimized production build in `build/` directory.

## Features

- Responsive design with Bauhaus principles
- Dark/Light theme toggle
- Custom accent color selection
- Search functionality
- Watch progress tracking
- Watchlist management
- User ratings
- Integrated Vidking Player

## Technologies

- React 18
- React Router v6
- Tailwind CSS
- Custom CSS Grid layout

## Project Structure

```
src/
├── pages/          # Page components (Home, Search, Watch, etc.)
├── components/     # Reusable components
├── api/           # API client
└── styles/        # Global styles
```

## API Integration

All API calls go through `/src/api/client.js`. Update `REACT_APP_API_URL` in `.env` to change backend URL.
