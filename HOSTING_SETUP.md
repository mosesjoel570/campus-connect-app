# Campus Connect - Hosting Setup Guide

Complete instructions for deploying Campus Connect to production servers.

## 🚀 Quick Start Options

Choose your deployment method below:

---

## **1. VERCEL (Recommended - 5 minutes)**

### Best for: Free hosting, auto-deployment, custom domains

**Step 1: Prepare your code**
```bash
cd campus-connect-app
git init
git add .
git commit -m "Initial commit"
```

**Step 2: Push to GitHub**
```bash
git remote add origin https://github.com/YOUR_USERNAME/campus-connect-app.git
git branch -M main
git push -u origin main
```

**Step 3: Deploy on Vercel**
1. Go to https://vercel.com
2. Click "New Project"
3. Select "Import Git Repository"
4. Choose your GitHub repo
5. Click "Deploy"
6. **Done!** Your app is live at `campus-connect-app.vercel.app`

**Step 4: Add custom domain (optional)**
1. Project Settings → Domains
2. Enter your domain name
3. Update DNS settings as instructed
4. Your app is now at your custom domain

### Environment Variables (if needed)
- None required for Campus Connect!

### Database (if adding backend)
- Vercel supports PostgreSQL, MongoDB integrations

---

## **2. NETLIFY (Free Alternative)**

### Best for: Easy drag-and-drop, good performance

**Option A: GitHub Deploy**
1. Go to https://netlify.com
2. Click "New site from Git"
3. Select "GitHub"
4. Choose your `campus-connect-app` repo
5. Verify build settings (use defaults)
6. Click "Deploy site"
7. Your site is live!

**Option B: Manual Deploy**
1. Drag and drop all files to Netlify
2. Site is instantly live

**Custom Domain:**
1. Domain settings → Add custom domain
2. Update DNS records
3. Enable HTTPS (automatic)

---

## **3. GITHUB PAGES (Free)**

### Best for: GitHub users, simple deployment

**Step 1: Create repository**
```
Repository name: yourusername.github.io
```

**Step 2: Upload files**
```bash
cd campus-connect-app
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/yourusername.github.io.git
git branch -M main
git push -u origin main
```

**Step 3: Access your site**
- URL: `https://yourusername.github.io`
- HTTPS: Automatic

**For custom domain:**
1. Add `CNAME` file to repo with domain name
2. Update domain DNS records to point to GitHub
3. Enable in Settings → Pages

---

## **4. HEROKU (Free tier ended - Paid option)**

### Best for: Node.js projects with backends

Create `Procfile`:
```
web: python -m http.server $PORT
```

Or `package.json` with:
```json
{
  "scripts": {
    "start": "http-server -p $PORT"
  }
}
```

Deploy:
```bash
heroku create campus-connect-app
git push heroku main
```

---

## **5. AWS S3 + CLOUDFRONT**

### Best for: Enterprise, custom infrastructure

**Step 1: Create S3 bucket**
1. AWS Console → S3
2. Create bucket: `campus-connect-app`
3. Enable "Static website hosting"
4. Upload all files

**Step 2: Set permissions**
Add bucket policy:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicRead",
      "Effect": "Allow",
      "Principal": "*",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::campus-connect-app/*"
    }
  ]
}
```

**Step 3: CloudFront distribution**
1. Create distribution
2. Set origin to your S3 bucket
3. Create SSL certificate
4. Point domain to CloudFront

**Step 4: Domain setup**
1. Route 53 → Create DNS record
2. Point to CloudFront distribution

---

## **6. AZURE STATIC WEB APPS**

### Best for: Microsoft ecosystem, GitHub integration

**Step 1: Create resource**
1. Azure Portal → Static Web Apps
2. Create new
3. Authenticate with GitHub
4. Select repository

**Step 2: Build configuration**
- Build location: `/`
- App location: `/`
- API location: (leave blank)

**Step 3: Deploy**
1. Review and create
2. GitHub Actions workflow auto-created
3. Pushes trigger automatic deployment

**Custom domain:**
1. Custom domains → Add
2. Update DNS records

---

## **7. TRADITIONAL HOSTING (GoDaddy, Bluehost, etc.)**

### Best for: Budget hosting, shared hosting

**Step 1: Get FTP credentials**
- Ask hosting provider for:
  - FTP/SFTP host
  - Username
  - Password
  - Port (usually 21 for FTP, 22 for SFTP)

**Step 2: Upload files**

Using **FileZilla** (free FTP client):
1. Download FileZilla
2. File → Site Manager
3. Enter credentials
4. Connect
5. Drag files to remote `/public_html` folder:
   - `index.html`
   - `style.css`
   - `script.js`
   - `service-worker.js`
   - `manifest.json`

Using **cPanel file manager**:
1. Login to cPanel
2. File Manager
3. Navigate to `public_html`
4. Upload all files

**Step 3: Enable HTTPS**
1. cPanel → AutoSSL
2. Or install free SSL via Let's Encrypt
3. Force HTTPS redirect

**Step 4: Test**
- Visit `https://yourdomain.com`
- Test PWA installation

---

## **8. DOCKER DEPLOYMENT**

### Best for: Containerized deployment, any cloud

**Create Dockerfile:**
```dockerfile
FROM node:16-alpine

WORKDIR /app

# Install http-server
RUN npm install -g http-server

# Copy files
COPY . .

# Expose port
EXPOSE 8080

# Start server
CMD ["http-server", "."]
```

**Build image:**
```bash
docker build -t campus-connect:latest .
```

**Run container:**
```bash
docker run -p 8080:8080 campus-connect:latest
```

**Deploy to Docker Hub:**
```bash
docker tag campus-connect:latest yourusername/campus-connect:latest
docker push yourusername/campus-connect:latest
```

**Kubernetes (K8s):**
```yaml
apiVersion: v1
kind: Pod
metadata:
  name: campus-connect
spec:
  containers:
  - name: app
    image: yourusername/campus-connect:latest
    ports:
    - containerPort: 8080
```

---

## **9. RAILWAY**

### Best for: Modern deployment, GitHub integration

1. Go to https://railway.app
2. Click "New Project"
3. Select GitHub repo
4. Select deployment: Static Site
5. Click "Deploy"
6. Get public URL instantly
7. Add custom domain in project settings

---

## **10. RENDER**

### Best for: Easy static hosting, web services

1. Go to https://render.com
2. New → Static Site
3. Connect GitHub repo
4. Configure: `campus-connect-app`
5. Deploy
6. Get free domain + custom domain support

---

## 🔒 Security Checklist

Before going live:

- [ ] **HTTPS enabled** - Required for PWA
- [ ] **Service Worker registered** - Check in DevTools
- [ ] **Manifest.json valid** - Use [app-manifest.firebaseapp.com](https://app-manifest.firebaseapp.com/)
- [ ] **CORS headers correct** (if needed)
- [ ] **Security headers set:**
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `X-XSS-Protection: 1; mode=block`
- [ ] **robots.txt added** (if applicable)
- [ ] **Firewall rules configured**
- [ ] **Backups enabled**

---

## 📊 Performance Optimization

### Before deployment:

**1. Minify CSS & JS:**
```bash
# Using npm
npm install -g csso-cli terser

csso style.css -o style.min.css
terser script.js -o script.min.js
```

**2. Update HTML to use minified files:**
```html
<link rel="stylesheet" href="style.min.css">
<script src="script.min.js"></script>
```

**3. Compress images:**
```bash
npm install -g imagemin-cli

imagemin icon.png --out-dir=compressed
```

**4. Enable Gzip compression:**
- Most hosting providers do this automatically
- Verify in HTTP response headers

**5. Set cache headers:**
```
# In Vercel (vercel.json)
{
  "headers": [
    {
      "source": "/service-worker.js",
      "headers": [{"key": "Cache-Control", "value": "public, max-age=0, must-revalidate"}]
    }
  ]
}
```

---

## 🚨 Troubleshooting Deployment

### App loads but styles missing
- Check file paths are relative
- Verify CSS file uploaded
- Clear browser cache (Ctrl+F5)

### Service Worker not registering
- HTTPS required - HTTP won't work
- Check DevTools → Application → Service Workers
- Verify `service-worker.js` file uploaded
- Check browser console for errors

### PWA installation not working
- Must be served over HTTPS
- Manifest.json must be valid
- Check manifest.json is served with `application/manifest+json` MIME type

### High memory usage
- Clear old service worker versions
- Limit localStorage size
- Consider indexedDB for larger data

### Slow loading
- Enable compression (Gzip/Brotli)
- Use CDN for static assets
- Minify CSS/JS
- Optimize images
- Add browser caching headers

---

## 📈 Monitoring & Analytics

### Add free analytics:

**Option 1: Google Analytics (free)**
```html
<!-- Add to <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

**Option 2: Fathom Analytics (privacy-first)**
- Simple, no cookies required
- Free tier available

**Option 3: Vercel Analytics**
- Auto-included with Vercel
- No code needed

---

## 🎉 Post-Deployment

1. **Test on multiple devices** - Desktop, tablet, mobile
2. **Verify PWA installation** works
3. **Test offline mode** - DevTools → Network → Offline
4. **Check performance** - https://pagespeed.web.dev
5. **Monitor errors** - Set up error tracking
6. **Get user feedback** - Share beta link
7. **Iterate** - Add features based on feedback

---

## Quick Reference

| Platform | Cost | Setup Time | HTTPS | Custom Domain |
|----------|------|-----------|-------|---|
| Vercel | Free | 5 min | ✅ | ✅ |
| Netlify | Free | 5 min | ✅ | ✅ |
| GitHub Pages | Free | 10 min | ✅ | ✅ |
| AWS S3 | $1-5/mo | 30 min | ✅ | ✅ |
| Traditional | $3-10/mo | 15 min | ✅ | ✅ |
| Azure | $5+/mo | 15 min | ✅ | ✅ |
| Heroku | $7+/mo | 10 min | ✅ | ✅ |
| Docker | Varies | 20 min | ✅ | ✅ |

---

**Need help?** Check deployment platform documentation or open an issue on GitHub!
