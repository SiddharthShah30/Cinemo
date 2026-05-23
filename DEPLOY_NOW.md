# 🚀 CINEMO DEPLOYMENT - COMPLETE STEP-BY-STEP GUIDE

## ✅ QUICKEST DEPLOYMENT (30 minutes)

**Using Vercel (Frontend) + Railway (Backend)**

This is the fastest way to get your app running 24/7 without your PC.

---

## 📋 PREREQUISITE (5 minutes)

### Step 1: Create GitHub Account (if you don't have one)
```
1. Visit: https://github.com/signup
2. Sign up with email
3. Verify email
4. Done!
```

### Step 2: Push Your Code to GitHub
```powershell
# In your Cinemo project folder

# Initialize git repo
git init

# Add all files
git add .

# Commit
git commit -m "Initial Cinemo commit"

# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/cinemo.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Done!** Your code is now on GitHub.

---

## 🌐 FRONTEND DEPLOYMENT (10 minutes) - VERCEL

### Step 1: Sign Up on Vercel
```
1. Visit: https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Click "Authorize Vercel"
5. Done!
```

### Step 2: Deploy Your Frontend
```
1. On Vercel dashboard, click "New Project"
2. Click "Import Git Repository"
3. Find "cinemo" repo and click "Import"
4. Configuration screen appears:
   - Framework: React ✓ (auto-selected)
   - Root Directory: ./frontend
   - Leave other settings as default
5. Click "Deploy"
6. Wait 2-3 minutes...
7. You get a URL like: cinemo-xyz.vercel.app
```

**Save this URL!** You'll need it for the backend.

---

## 🔧 BACKEND DEPLOYMENT (15 minutes) - RAILWAY

### Step 1: Sign Up on Railway
```
1. Visit: https://railway.app
2. Click "Login with GitHub"
3. Click "Authorize"
4. Done!
```

### Step 2: Create New Project
```
1. Click "Create New Project"
2. Click "Deploy from GitHub"
3. Find "cinemo" repo and click
4. Select "Deploy Now"
```

### Step 3: Add PostgreSQL Database
```
1. In Railway dashboard, click "+ Add"
2. Click "PostgreSQL"
3. Wait for it to spin up (~30 seconds)
4. Done!
```

### Step 4: Configure Environment Variables
```
In Railway dashboard, for your backend service:

1. Click "Variables" tab
2. Add these:
   
   JWT_SECRET=your_secret_key_here
   NODE_ENV=production
   DB_HOST=[from PostgreSQL service]
   DB_PORT=5432
   DB_NAME=railway
   DB_USER=postgres
   DB_PASSWORD=[from PostgreSQL service]
   REACT_APP_API_URL=https://[your-backend-url]
   
   (Railway auto-generates DB credentials - they appear in Variables)

3. Backend automatically redeploys
4. Get your backend URL (shown in Railway)
```

**Save the backend URL!**

---

## 🔗 CONNECT FRONTEND TO BACKEND (5 minutes)

### Step 1: Update Frontend Environment
```
1. In your local project, edit: frontend/.env

Change:
   REACT_APP_API_URL=http://localhost:5000

To:
   REACT_APP_API_URL=https://[your-railway-backend-url]

2. Save file
```

### Step 2: Rebuild and Deploy
```powershell
# From project root

cd frontend
npm run build

# Push to GitHub
git add .
git commit -m "Update API URL for production"
git push

# Vercel automatically redeploys!
# Wait 2-3 minutes for new deployment
```

---

## ✅ VERIFY EVERYTHING WORKS

### Test Your Live App
```
1. Open: https://your-vercel-url.vercel.app
2. You should see Cinemo app
3. Click "Register"
4. Create test account
5. Search for a movie
6. Try playing video
7. Test dark mode
8. Done!
```

### Test on Android Phone
```
1. Connect phone to same WiFi or use mobile data
2. Open Chrome
3. Go to: https://your-vercel-url.vercel.app
4. Menu → Install app
5. Add to home screen
6. Test features
```

---

## 📊 YOUR FINAL SETUP

| Component | Location | Status |
|-----------|----------|--------|
| Frontend | https://your-vercel-url.vercel.app | ✅ Live |
| Backend API | https://your-railway-url.railway.app | ✅ Live |
| Database | PostgreSQL on Railway | ✅ Live |
| Can PC be off? | YES ✓ | ✅ Yes! |
| Works 24/7? | YES ✓ | ✅ Yes! |

---

## 🎯 WHAT YOU GET

✅ Your app is live 24/7  
✅ Works on all devices (iOS, Android, Windows, Linux)  
✅ Can install as PWA on any device  
✅ PC can be completely off  
✅ Auto-scales if you get many users  
✅ Free tier (up to ~5,000 monthly users)  
✅ Custom domain support (if you buy one)  

---

## 💰 COST

| Service | Cost |
|---------|------|
| **Vercel** | Free tier (or $20/month pro) |
| **Railway** | Free tier (~$5 credits/month) then pay-as-you-go |
| **Domain** | $10-15/year (optional) |
| **Total** | **FREE** (with free tiers) |

---

## 🔄 UPDATES & CHANGES

When you want to update your app:

```powershell
# Make changes to your code

# Test locally
npm start (both backend and frontend)

# Push to GitHub
git add .
git commit -m "Update description"
git push

# Services auto-redeploy!
# Vercel: 2-3 minutes
# Railway: 5-10 minutes
```

---

## 🆘 TROUBLESHOOTING

### "Can't connect to API"
```
1. Check Railway backend URL in Vercel environment variables
2. Verify backend is running on Railway
3. Check database connection
4. See Railway logs for errors
```

### "Videos won't play"
```
1. Check internet connection
2. Try different video quality
3. Verify Vidking API is accessible
```

### "App crashes"
```
1. Check Vercel logs: Vercel dashboard → Log details
2. Check Railway logs: Railway dashboard → Logs
3. Look for error messages
4. Fix code and push to GitHub
```

---

## 📞 HELP LINKS

- **Vercel Docs**: https://vercel.com/docs
- **Railway Docs**: https://docs.railway.app
- **GitHub Help**: https://docs.github.com

---

## ✨ NEXT STEPS

### Right Now
1. Create GitHub account
2. Push code to GitHub
3. Deploy frontend to Vercel
4. Deploy backend to Railway
5. Connect them
6. Test!

### Today
- Test on different devices
- Share link with friends
- Collect feedback

### Next Week
- (Optional) Buy custom domain
- (Optional) Build Android APK
- (Optional) Submit to Google Play

---

## 🎉 SUMMARY

You'll have:
- ✅ Frontend running 24/7 on Vercel
- ✅ Backend running 24/7 on Railway
- ✅ Database running 24/7
- ✅ Access from any device
- ✅ PC completely free
- ✅ Works forever (free tier)
- ✅ Auto-updates when you push to GitHub

**Total setup time: 30 minutes**  
**Total cost: FREE**  
**Result: Your app is live! 🚀**

---

**Ready? Follow the steps above starting with "PREREQUISITE"**
