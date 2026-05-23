# Cinemo Backend API

Express.js REST API server for the Cinemo streaming app.

## Quick Start

```bash
npm install
npm run dev
```

Server runs on `http://localhost:5000`

## Database Setup

```bash
npm run migrations
```

This creates all required tables (users, watchlist, watch_history, ratings).

## API Endpoints

### Authentication

- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/login` - User login

### Content Discovery

- **GET** `/api/content/search?q=query&type=movie|tv|all` - Search content
- **GET** `/api/content/details/:id` - Get content details
- **GET** `/api/content/trending` - Get trending content
- **GET** `/api/content/recommendations` - Get personalized recommendations (requires auth)

### User Profile

- **GET** `/api/user/profile` - Get current user profile (requires auth)
- **PUT** `/api/user/profile` - Update profile (requires auth)
- **PUT** `/api/user/preferences` - Update theme/color preferences (requires auth)

### Watchlist & History

- **GET** `/api/watchlist` - Get user's watchlist (requires auth)
- **POST** `/api/watchlist` - Add to watchlist (requires auth)
- **DELETE** `/api/watchlist/:content_id` - Remove from watchlist (requires auth)
- **POST** `/api/watchlist/progress` - Update watch progress (requires auth)
- **GET** `/api/watchlist/history/:content_id` - Get watch history for content (requires auth)
- **POST** `/api/watchlist/rate` - Rate content (requires auth)

## Environment Variables

Create a `.env` file with:

```
BACKEND_PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key
DB_HOST=localhost
DB_PORT=5432
DB_NAME=cinemo_db
DB_USER=postgres
DB_PASSWORD=postgres_password
SHOWBOX_API_BASE=https://mbpapi.shegu.net/api/api_client/index/
SHOWBOX_VERSION=11.5
SHOWBOX_CHILD_MODE=0
```

## Technologies

- Express.js - Web framework
- PostgreSQL - Database
- JWT - Authentication
- bcryptjs - Password hashing
- Axios - HTTP client
