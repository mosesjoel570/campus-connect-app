# 📤 GitHub Setup & Deployment Guide

## Step 1: Initialize Git Repository

```bash
# Navigate to project
cd campus-connect-app

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Campus Connect App with Firebase"

# Create main branch
git branch -M main
```

## Step 2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Fill in:
   - **Repository name:** `campus-connect-app`
   - **Description:** Campus Connect - Student Community Platform
   - **Visibility:** Public (required for free GitHub Pages)
   - **Initialize:** DO NOT select anything
3. Click **"Create repository"**

## Step 3: Connect Local to GitHub

Copy and paste the commands from GitHub:

```bash
git remote add origin https://github.com/YOUR_USERNAME/campus-connect-app.git
git branch -M main
git push -u origin main
```

## Step 4: Verify Upload

1. Go to your GitHub repo: `github.com/YOUR_USERNAME/campus-connect-app`
2. Verify all files are there
3. Check `.gitignore` was uploaded

---

## Deploy Options

### ✅ Option A: Firebase Hosting (Easiest)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Deploy
firebase deploy

# Your app: https://YOUR_PROJECT.web.app
```

**Automatic deployment on push:**
1. Add GitHub Actions workflow
2. On every push to main → auto-deploys to Firebase

### ✅ Option B: Vercel (Best Performance)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts
```

**Connect to GitHub for auto-deploy:**
1. Go to vercel.com
2. Select your GitHub repo
3. Auto-deploys on push!

### ✅ Option C: Netlify (Free)

**Via GitHub:**
1. Go to [netlify.com](https://netlify.com)
2. "New site from Git"
3. Select GitHub repo
4. Deploy!

Auto-deploys on every push to main.

### ✅ Option D: GitHub Pages (Static only)

1. Go to repo Settings
2. "Pages" section
3. Build and deployment → GitHub Actions
4. Select default workflow
5. Deploy!

**Your site:** `https://YOUR_USERNAME.github.io/campus-connect-app/`

---

## Auto-Deployment with GitHub Actions

### Setup Firebase Auto-Deploy

Create file: `.github/workflows/firebase-deploy.yml`

```yaml
name: Deploy to Firebase

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Firebase
        uses: w9jds/firebase-action@master
        with:
          args: deploy --only hosting
        env:
          FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

### Get Firebase Token

```bash
firebase login:ci
# Copy token from output
```

### Add to GitHub Secrets

1. GitHub repo → Settings → Secrets and variables → Actions
2. New repository secret
3. Name: `FIREBASE_TOKEN`
4. Value: Paste your Firebase token
5. Add secret

**Now every push deploys automatically!**

---

## Environment Variables on GitHub

### Add `.env` Secrets

1. Settings → Secrets and variables → Actions
2. New repository secret
3. Add each variable:
   - `FIREBASE_API_KEY`
   - `FIREBASE_PROJECT_ID`
   - `MONGODB_URI` (if using)
   - etc.

### Use in GitHub Actions

```yaml
env:
  FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
  FIREBASE_PROJECT_ID: ${{ secrets.FIREBASE_PROJECT_ID }}
```

---

## Continuous Deployment (CD)

### Auto-Deploy on Push

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: npm install
      
      - name: Deploy
        run: npm run deploy
        env:
          FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

---

## GitHub Collaboration

### Add Collaborators

1. Settings → Collaborators
2. Click "Add people"
3. Enter GitHub username
4. Set permissions

### Protect Main Branch

1. Settings → Branches
2. Add rule for `main`
3. Require pull requests
4. Require status checks to pass
5. Dismiss stale pull requests

---

## Monitoring Deployments

### GitHub Actions Dashboard

1. Actions tab → All workflows
2. See deployment status
3. Click for logs
4. Debug failed deployments

### Deployment Notifications

Enable in repo:
1. Settings → Email notifications
2. Check "Deployments"
3. Get email on each deploy

---

## Common GitHub Issues

### ❌ "fatal: 'origin' does not appear to be a git repository"
```bash
# Solution: Initialize git
git init
git remote add origin https://github.com/YOUR_USERNAME/campus-connect-app.git
```

### ❌ "remote: Repository not found"
```bash
# Solution: Check repo URL is correct
# Verify repo exists on GitHub
git remote -v  # Check remote URL
```

### ❌ "rejected ... [remote rejected]"
```bash
# Solution: Pull latest changes first
git pull origin main
git push origin main
```

### ❌ Files not uploading
```bash
# Solution: Check .gitignore
# Remove files from .gitignore if needed
git add -f FILE_NAME  # Force add
```

---

## GitHub Security

### Protect Secrets
- Never commit `.env` files
- Use GitHub Secrets for sensitive data
- Rotate tokens regularly
- Use branch protection rules

### Enable Security Features
1. Settings → Security
2. Enable "Dependabot alerts"
3. Enable "Dependabot security updates"
4. Enable "Secret scanning"

---

## GitHub Pages (Static Hosting)

### Enable GitHub Pages

1. Settings → Pages
2. Build and deployment:
   - Source: GitHub Actions
   - Select default workflow
3. Deploy!

**Your site:** `https://YOUR_USERNAME.github.io/campus-connect-app/`

### Custom Domain

1. Settings → Pages
2. Custom domain: enter your domain
3. Add DNS record (TXT): verification
4. Update CNAME record to point to GitHub

---

## GitHub CLI (Advanced)

```bash
# Install
brew install gh  # macOS
winget install GitHub.CLI  # Windows

# Login
gh auth login

# Create repo from command line
gh repo create campus-connect-app --public --source=. --remote=origin --push

# View deployment status
gh run list

# Trigger workflow
gh workflow run firebase-deploy.yml
```

---

## Best Practices

✅ **Commit messages:**
- Descriptive (not "fix", but "Fix search filter bug")
- Start with action (Add, Fix, Update, Remove)
- Reference issues: "Fix #123"

✅ **Branch naming:**
- `feature/add-notifications`
- `fix/search-bug`
- `docs/update-readme`

✅ **Pull requests:**
- Add description
- Link issues
- Request reviews
- Wait for approval before merge

✅ **Release management:**
- Create releases for versions
- Tag commits: `v1.0.0`
- Write release notes

---

## Your Deployment is Ready!

Next steps:
1. ✅ Code pushed to GitHub
2. ✅ GitHub Actions configured
3. ✅ Auto-deployment enabled
4. ✅ Live URL ready

**Share your GitHub link and live app with others!**

