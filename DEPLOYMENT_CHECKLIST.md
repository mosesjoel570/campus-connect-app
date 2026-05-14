# ✅ Deployment Checklist & Troubleshooting

## Pre-Deployment Checklist

### Code Quality
- [ ] All JavaScript files have no console errors
- [ ] CSS is responsive on mobile, tablet, desktop
- [ ] HTML is semantic and accessible
- [ ] Service worker loads without errors
- [ ] Manifest.json is valid
- [ ] All external links work
- [ ] Forms validate input correctly

### Testing
- [ ] Test adding a post
- [ ] Test editing a post
- [ ] Test deleting a post
- [ ] Test search functionality
- [ ] Test category filters
- [ ] Test on mobile device (responsive)
- [ ] Test offline capability (service worker)
- [ ] Test PWA installation

### Configuration
- [ ] `.env.example` has all required variables documented
- [ ] `.gitignore` prevents `.env` from uploading
- [ ] `package.json` has all dependencies listed
- [ ] `manifest.json` is valid JSON
- [ ] No hardcoded API keys in code

### Git Setup
- [ ] Git initialized in project folder
- [ ] `.gitignore` prevents node_modules/ upload
- [ ] All files added except .env and node_modules
- [ ] Initial commit created
- [ ] GitHub repo created (public)
- [ ] Remote origin added
- [ ] Pushed to GitHub successfully

### Database Configuration
- [ ] Firebase project created (or MongoDB database)
- [ ] Security rules configured (Firebase)
- [ ] Environment variables filled in `.env`
- [ ] Database connection tested locally
- [ ] Test post added to cloud database

### Deployment Files
- [ ] `vercel.json` configured correctly
- [ ] `firebase.json` configured correctly
- [ ] GitHub Actions workflow ready
- [ ] `.github/workflows/` folder exists
- [ ] Deploy script (`setup.sh`) is executable

---

## Deployment Verification

### Local Testing
```bash
# Test Firebase config
npm test

# Test server (if Node.js)
npm start

# Check for build errors
npm run build
```

### Firebase Deployment
```bash
# Login
firebase login

# Test deployment
firebase deploy --dry-run

# Deploy
firebase deploy

# Check status
firebase apps:list
```

### Vercel Deployment
```bash
# Login
vercel login

# Deploy preview
vercel --prod

# View deployment
vercel inspect
```

### GitHub Actions
```bash
# Check workflow syntax
npm run lint

# View GitHub Actions status
gh run list
```

---

## Troubleshooting Guide

### 🔴 Firebase Connection Issues

**Problem:** "Failed to initialize Firebase"
```
Solution:
1. Check firebase-config.js is in project root
2. Verify all config values in .env file
3. Ensure Firebase project exists
4. Check Firebase SDK version in package.json
```

**Problem:** "Database is offline"
```
Solution:
1. Go to Firebase Console
2. Check Realtime Database is enabled
3. Verify database URL in config
4. Check internet connection
```

**Problem:** "Permission denied writing to database"
```
Solution:
1. Firebase Console → Database → Rules
2. Check if write rules allow your user
3. For testing: set rules to allow all (temp)
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

---

### 🔴 GitHub Push Errors

**Problem:** "fatal: not a git repository"
```bash
Solution:
git init
git remote add origin https://github.com/YOUR_USERNAME/campus-connect-app.git
git add .
git commit -m "Initial commit"
git push -u origin main
```

**Problem:** "remote: Repository not found"
```bash
Solution:
# Check remote URL
git remote -v

# Fix if wrong
git remote set-url origin https://github.com/CORRECT_USERNAME/campus-connect-app.git
```

**Problem:** "rejected ... [remote rejected]"
```bash
Solution:
# Pull latest changes
git pull origin main

# Resolve conflicts if any
# Then push again
git push origin main
```

---

### 🔴 Deployment Not Working

**Problem:** "404 Not Found" after deploying
```
Solution (Firebase):
1. Check firebase.json exists and is valid
2. Verify index.html is in public folder
3. Run: firebase deploy --debug

Solution (Vercel):
1. Check vercel.json configuration
2. Ensure build command is correct
3. Run: vercel --prod --debug
```

**Problem:** "App shows but no database data"
```
Solution:
1. Check if firebase-config.js is loaded
2. Verify .env variables are set on deployment platform
3. Check browser console for errors (F12)
4. Test database connection:
   - Go to Firebase Console
   - Check Database tab
   - Verify posts collection has data
```

**Problem:** "Blank white page"
```
Solution:
1. Check browser console (F12)
2. Look for JavaScript errors
3. Check index.html loads
4. Verify service worker is running
5. Clear browser cache (Ctrl+Shift+Delete)
```

---

### 🔴 Service Worker Issues

**Problem:** "Service Worker registration failed"
```
Solution:
1. Verify service-worker.js is in root folder
2. Check JavaScript for syntax errors
3. Service workers require HTTPS (except localhost)
4. Check browser console for specific error
```

**Problem:** "App doesn't work offline"
```
Solution:
1. Open app online first (to cache assets)
2. Check manifest.json exists and is valid
3. Verify assets are listed in service worker cache
4. Clear site storage in DevTools
```

---

### 🔴 GitHub Actions Failures

**Problem:** "Workflow file not found"
```
Solution:
1. Create .github/workflows/deploy.yml
2. Check YAML syntax (use https://www.yamllint.com/)
3. Ensure file permissions are correct
4. Push to GitHub
```

**Problem:** "Deploy step failed"
```
Solution:
1. Check GitHub Actions logs
2. Verify secrets are set in Settings
3. Check Firebase token is valid
4. Look for error messages in logs
```

**Problem:** "Secret not found"
```
Solution:
1. Go to GitHub repo Settings
2. Secrets and variables → Actions
3. Add missing secret
4. Restart workflow
```

---

### 🔴 MongoDB Connection Issues

**Problem:** "MongoNetworkError: connect ECONNREFUSED"
```
Solution:
1. Verify MongoDB connection string in .env
2. Check MongoDB server is running
3. Verify username/password in connection string
4. Check IP whitelist in MongoDB Atlas
```

**Problem:** "Authentication failed"
```
Solution:
1. Check MongoDB username and password
2. Verify special characters are URL-encoded
3. Check database user has right permissions
4. Reset password in MongoDB Atlas
```

---

### 🔴 Node.js Server Issues

**Problem:** "Cannot find module"
```bash
Solution:
npm install
npm list  # Check installed packages
```

**Problem:** "Port already in use"
```bash
Solution:
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process
kill -9 PID  # macOS/Linux
taskkill /PID <PID> /F  # Windows

# Or use different port
PORT=5001 npm start
```

**Problem:** "Cannot POST /api/posts"
```
Solution:
1. Check server.js has correct route handlers
2. Verify request headers include Content-Type: application/json
3. Check CORS is enabled
4. Test with curl:
   curl -X POST http://localhost:5000/api/posts \
     -H "Content-Type: application/json" \
     -d '{"title":"Test","description":"Test"}'
```

---

### 🔴 CORS Errors

**Problem:** "Access to XMLHttpRequest blocked by CORS policy"
```javascript
Solution (Node.js):
const cors = require('cors');
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

Solution (Firebase):
// Firebase handles CORS automatically
// For custom domain, add to Security Headers
```

---

### 🔴 SSL/HTTPS Errors

**Problem:** "Mixed Content: The page was loaded over HTTPS, but requested an insecure resource"
```
Solution:
1. Ensure all assets use HTTPS
2. Check for http:// URLs in code
3. Firebase and Vercel provide free HTTPS
4. Redirect http to https
```

---

## Performance Optimization

### Check Performance
```bash
# Lighthouse audit in DevTools
# F12 → Lighthouse tab → Analyze page load

# Check Core Web Vitals
# DevTools → Audits → Run audit
```

### Optimize Images
- Compress SVG files
- Use correct image format (PNG for icons, JPG for photos)
- Lazy load images
- Use responsive images

### Optimize JavaScript
- Remove console.log() in production
- Minify code
- Split code into modules
- Use async/defer for scripts

### Optimize CSS
- Remove unused styles
- Use CSS variables
- Minify CSS
- Use CSS Grid for layout

---

## Security Checklist

- [ ] `.env` file is in `.gitignore` (not uploaded)
- [ ] No API keys hardcoded in JavaScript
- [ ] Firebase security rules are restrictive
- [ ] HTTPS is enabled (automatic on Firebase/Vercel)
- [ ] CORS is configured properly
- [ ] Input validation on all forms
- [ ] No sensitive data in localStorage
- [ ] Service worker has proper cache strategy
- [ ] GitHub secrets are used for sensitive data
- [ ] Dependabot alerts enabled on GitHub

---

## Rollback Procedures

### Rollback Firebase
```bash
# View deployment history
firebase apps:list

# Revert to previous version
firebase deploy --except functions --token $FIREBASE_TOKEN --version <VERSION>
```

### Rollback GitHub
```bash
# View commit history
git log --oneline

# Revert to previous commit
git revert <COMMIT_HASH>

# Or reset (be careful!)
git reset --hard <COMMIT_HASH>
```

### Rollback Vercel
```bash
# Deployments tab in Vercel
# Click "Rollback" button on previous deployment
```

---

## Monitoring & Alerts

### Firebase Console Monitoring
- Database usage (real-time)
- Authentication events
- Performance metrics
- Error logs

### GitHub Actions Notifications
- Email on failed workflows
- Slack integration available
- Custom webhooks

### Vercel Analytics
- Page speed metrics
- Core Web Vitals
- Traffic analytics

---

## Getting Help

### Debug Tools
- Browser DevTools (F12)
- Firebase Console
- GitHub Actions logs
- Vercel Analytics dashboard
- MongoDB Atlas monitoring

### Resources
- Firebase Docs: https://firebase.google.com/docs
- GitHub Docs: https://docs.github.com
- MDN Web Docs: https://developer.mozilla.org
- Stack Overflow: https://stackoverflow.com

### Common Commands Reference

```bash
# Git
git status                    # Check changes
git log --oneline            # View history
git diff                      # See differences
git rebase main              # Update branch

# Node.js
npm install                  # Install packages
npm start                    # Start server
npm test                     # Run tests
npm run build                # Build for production

# Firebase
firebase login               # Login to Firebase
firebase deploy              # Deploy
firebase emulate hosting     # Test locally
firebase apps:list           # View apps

# Vercel
vercel login                 # Login
vercel                       # Deploy
vercel --prod                # Production deploy
vercel env                   # Manage env vars
```

---

## Success Criteria

✅ Your app is successfully deployed when:
1. Website loads without errors
2. Posts can be added/edited/deleted
3. Database persists data (check Firebase Console)
4. Search and filters work
5. Mobile responsive design works
6. Service worker offline mode works
7. Custom domain works (if configured)
8. GitHub Actions deploy automatically
9. Performance is acceptable (< 3s load time)
10. Security score is A or higher

🎉 **Congratulations! Your Campus Connect App is live!**

