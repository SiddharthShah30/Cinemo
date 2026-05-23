# 🚀 DEPLOYMENT CHECKLIST - FOLLOW IN ORDER

## ✅ STEP 1: PREPARE CODE (2 minutes)

```
Make sure you're in your Cinemo project folder

Check that these folders exist:
  ☐ backend/     (with src/ folder inside)
  ☐ frontend/    (with public/, src/, build/ folders)
  ☐ mobile/      (with app/ folder inside)
  ☐ desktop/     (with public/ folder inside)

Check that these files exist:
  ☐ .env         (configuration file)
  ☐ .gitignore   (for GitHub)
  ☐ START.bat    (Windows launcher)
```

---

## ✅ STEP 2: PUSH CODE TO GITHUB (5 minutes)

### Option A: Use Helper Script (Easiest)
```powershell
# Windows
SETUP_GITHUB.bat

# macOS/Linux
chmod +x SETUP_GITHUB.sh
./SETUP_GITHUB.sh
```

**Follow the prompts and you're done!**

### Option B: Manual GitHub Setup
```powershell
# Windows PowerShell

# 1. Initialize git
git init

# 2. Configure git
git config user.name "Your Name"
git config user.email "your@email.com"

# 3. Add files
git add .

# 4. Commit
git commit -m "Initial Cinemo commit"

# 5. Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/cinemo.git

# 6. Push
git branch -M main
git push -u origin main

# Enter your GitHub token when prompted
```

**Result**: Your code is now on GitHub!

---

## ✅ STEP 3: DEPLOY FRONTEND (10 minutes)

```
1. Open: https://vercel.com
2. Sign Up → Continue with GitHub
3. Click "Authorize Vercel"
4. Wait for redirect...

5. Click "New Project"
6. Click "Import Git Repository"
7. Find and select "cinemo"
8. Click "Import"

9. Configuration:
   ☐ Framework: React (auto-detected)
   ☐ Root Directory: ./frontend
   ☐ Leave everything else default

10. Click "Deploy"
11. Wait 2-3 minutes for deployment

✅ You'll get a URL like: cinemo-xyz.vercel.app
SAVE THIS URL! 📍
```

---

## ✅ STEP 4: DEPLOY BACKEND (10 minutes)

```
1. Open: https://railway.app
2. Sign Up → Login with GitHub
3. Click "Authorize"

4. Click "Create New Project"
5. Click "Deploy from GitHub"
6. Find and select "cinemo" repo
7. Wait for deployment to start

8. Once deployed:
   Click "+ Add" next to "Services"
9. Click "PostgreSQL"
10. Wait for database to start (~30 seconds)

11. Click your backend service
12. Click "Variables" tab
13. Add these environment variables:

    JWT_SECRET=change_this_to_secure_key_12345
    NODE_ENV=production
    
    (Railway will auto-fill the DATABASE variables)
    
14. Save changes
15. Backend auto-redeploys

✅ You'll get an API URL shown in Railway
SAVE THIS URL! 📍
```

---

## ✅ STEP 5: CONNECT FRONTEND TO BACKEND (5 minutes)

```
1. On your computer, in Cinemo project:
   Edit file: frontend/.env

2. Change line:
   FROM: REACT_APP_API_URL=http://localhost:5000
   TO:   REACT_APP_API_URL=https://[your-railway-backend-url]

3. Save file

4. Push to GitHub:
   git add .
   git commit -m "Update API URL for production"
   git push

5. Vercel automatically redeploys!
   Wait 2-3 minutes...

✅ Done!
```

---

## ✅ STEP 6: TEST EVERYTHING (5 minutes)

```
1. Open your Vercel URL in browser:
   https://your-url.vercel.app

2. Click "Register"
3. Create test account
4. Search for a movie
5. Try to play video
6. Toggle dark mode
7. Add to watchlist

✅ If everything works → You're deployed!
❌ If something fails → Check error in browser console (F12)
```

---

## ✅ STEP 7: TEST ON ANDROID (3 minutes)

```
1. Get your computer's IP address:
   Windows: Open CMD → type ipconfig
   Look for IPv4 Address (like 192.168.1.100)

2. On Android phone (same WiFi):
   Open Chrome
   Type: https://your-vercel-url.vercel.app

3. Menu → Install app
4. Add to home screen

✅ App works on Android!
```

---

## 🎯 VERIFICATION CHECKLIST

```
☐ Code pushed to GitHub
☐ Frontend deployed on Vercel (have URL)
☐ Backend deployed on Railway (have URL)
☐ PostgreSQL database added on Railway
☐ Frontend .env updated with backend URL
☐ Frontend redeployed after env change
☐ Frontend works in browser
☐ Backend API responding
☐ Videos play correctly
☐ Watchlist saves items
☐ Dark mode works
☐ App installs on Android
```

---

## 📊 FINAL RESULT

| Component | Status |
|-----------|--------|
| Frontend URL | ✅ https://your-vercel-url.vercel.app |
| Backend URL | ✅ https://your-railway-url.railway.app |
| Database | ✅ PostgreSQL running on Railway |
| PC Required? | ❌ NO - PC can be off! |
| Works 24/7? | ✅ YES! |
| Cost | ✅ FREE (free tier) |

---

## 🆘 TROUBLESHOOTING

### "Can't find my repo in Vercel"
```
→ Make sure code is pushed to GitHub
→ Try signing out and back in
→ Refresh the page
```

### "Deployment failed"
```
→ Check Vercel logs for errors
→ Common issue: missing node_modules
  (Should be auto-installed by Vercel)
→ Check .env variables are correct
```

### "Can't connect to API"
```
→ Check backend URL in frontend/.env
→ Verify Railway backend is running
→ Check Railway database is running
→ Review Railway logs for errors
```

### "Videos won't play"
```
→ Check internet connection
→ Try different video quality
→ Verify Vidking API is accessible
```

---

## ✨ DONE!

Your app is now live and accessible from anywhere!

**Next**: Share the URL with friends! 🎉

**Future**: 
- (Optional) Buy custom domain
- (Optional) Build Android APK
- (Optional) Update app as you make changes

---

**Total time: ~30 minutes**  
**Result: App running 24/7 forever!** ✅
