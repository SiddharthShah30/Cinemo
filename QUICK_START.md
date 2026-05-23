# QUICK START GUIDE
# Get Cinemo running in 5 minutes

## Prerequisites

Make sure you have:
- Docker & Docker Compose installed
- Port 5000 (backend), 3000 (frontend), 5432 (database) available
- Git (to clone/commit changes)

## Step 1: Start Everything with Docker

```powershell
# Windows
docker-compose up -d

# Or with logs visible
docker-compose up
```

Wait 30-60 seconds for services to start.

## Step 2: Initialize Database

```powershell
# Run migrations
docker exec cinemo_backend npm run migrations
```

You should see:
```
✅ Tables created successfully
```

## Step 3: Access Your App

### Web App (PWA)
- **URL**: http://localhost:3000
- **Install**: Click browser menu → Install app
- **Works**: iPhone/iPad, Android, Windows, Linux

### Backend API
- **URL**: http://localhost:5000
- **Health Check**: http://localhost:5000/health
- **API Docs**: Check `/backend/src/routes` for endpoints

### Database
- **Host**: localhost:5432
- **User**: postgres
- **Password**: postgres_password
- **Database**: cinemo_db

## Step 4: Create Account & Test

1. Open http://localhost:3000
2. Click "Register"
3. Create account (any email works locally)
4. Search for movies/shows
5. Click play icon to watch
6. Add to watchlist
7. Try dark/light theme toggle

## Step 5: Test PWA (Mobile/Desktop)

**iPhone/iPad**:
- Safari → Share → Add to Home Screen

**Android**:
- Chrome → Menu → Install app

**Windows**:
- Edge/Chrome → Menu → Install app

**Linux**:
- Chrome → Menu → Install app

## Verify Everything Works

- ✅ Can register/login
- ✅ Can search for content
- ✅ Videos play with Vidking Player
- ✅ Watchlist saves items
- ✅ Dark/Light mode works
- ✅ Theme persists (localStorage)
- ✅ PWA install prompt appears
- ✅ Works offline (cached content)

## Stopping Services

```powershell
# Stop all containers
docker-compose down

# Stop and remove volumes (delete database)
docker-compose down -v
```

## Viewing Logs

```powershell
# All services
docker-compose logs -f

# Just backend
docker-compose logs -f backend

# Just frontend
docker-compose logs -f frontend

# Just database
docker-compose logs -f postgres
```

## Troubleshooting

### "Connection refused" on port 5000
→ Backend not started, wait 30 seconds or check: `docker-compose logs backend`

### "Can't connect to database"
→ Postgres not ready, wait 10 seconds or restart: `docker-compose restart`

### "Videos won't play"
→ Check network is connected to internet (needs Vidking API)
→ Try different video quality

### "Can't login"
→ Clear browser cache: Ctrl+Shift+Del → Clear all
→ Try registering new account

### Port already in use
→ Change ports in docker-compose.yml:
```yaml
ports:
  - "3001:3000"  # Change 3000 to 3001
  - "5001:5000"  # Change 5000 to 5001
```

## Next Steps

1. **Customize Theme**: Profile → Settings → Pick accent color
2. **Add Users**: Register multiple accounts to test
3. **Test Android APK**: See ANDROID_BUILD.md
4. **Deploy to Production**: See DISTRIBUTION.md
5. **Push to GitHub**: `git add . && git commit -m "Initial commit"` then `git push`

## Environment Variables

All settings in `.env` file. For production:

```env
# Change these:
JWT_SECRET=generate_new_secure_key_here
NODE_ENV=production
DB_PASSWORD=strong_password_here
REACT_APP_API_URL=https://your-domain.com
```

Then rebuild: `docker-compose up -d --build`

## Security Checklist

For production, ensure:
- [ ] JWT_SECRET is changed
- [ ] Database password is strong
- [ ] API URL points to your domain
- [ ] HTTPS is enabled (reverse proxy)
- [ ] Database has backups
- [ ] Firewall restricts access
- [ ] Rate limiting is enabled

## Getting Help

1. Check logs: `docker-compose logs -f`
2. Review [LAUNCH_GUIDE.md](./LAUNCH_GUIDE.md)
3. See [DISTRIBUTION.md](./DISTRIBUTION.md) for deployment
4. Check [PWA_INSTALLATION.md](./PWA_INSTALLATION.md) for user guide

---

**That's it!** Your Cinemo streaming app is running. 🎉

Enjoy streaming! 🎬
