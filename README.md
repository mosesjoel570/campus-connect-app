# 🎓 Campus Connect

A modern Progressive Web App (PWA) for university students to connect, share ideas, organize study groups, and build campus community.

## 📋 Table of Contents

- [Features](#features)
- [Installation](#installation)
  - [Desktop Installation](#desktop-installation)
  - [Mobile Installation](#mobile-installation)
  - [Localhost Setup](#localhost-setup)
- [Hosting Guide](#hosting-guide)
- [Usage](#usage)
- [Technologies](#technologies)
- [Contributing](#contributing)

## ✨ Features

- **📝 Create Posts** - Share announcements, thoughts, and ideas
- **🏷️ Categories** - Organize posts by topic (Classes, Events, Study Groups, General)
- **🔍 Search** - Easily find posts by keywords
- **✏️ Edit & Delete** - Manage your posts
- **⏰ Timestamps** - See when posts were created
- **📱 Responsive Design** - Works seamlessly on desktop and mobile
- **💾 Offline Support** - Service Worker enables offline functionality
- **🔔 Notifications** - Get alerts for important events
- **📦 PWA** - Install as a standalone app on any device

## 🚀 Installation

### Desktop Installation

#### Chrome/Chromium-based browsers (Edge, Brave, Opera):
1. Open the app in your browser
2. Click the **Install icon** (⬇️) in the address bar
3. Click **"Install"** in the prompt
4. The app will appear on your desktop and taskbar

#### Firefox:
1. Open the app in Firefox
2. Click the **menu icon** (≡) → **"Install Campus Connect"**
3. The app will be added to your applications

#### Safari (Mac):
1. Open the app in Safari
2. Click **File** → **Add to Dock**
3. Or use **Share** → **Add to Home Screen** (works like a bookmark)

### Mobile Installation

#### Android:
1. Open the app in **Chrome** or **Edge**
2. Tap the **menu icon** (⋮)
3. Select **"Install app"** or **"Add to Home Screen"**
4. The app will be added to your home screen

#### iOS:
1. Open the app in **Safari**
2. Tap the **Share button** (↗️)
3. Select **"Add to Home Screen"**
4. Name the shortcut and tap **"Add"**
5. The app will appear on your home screen

### Localhost Setup

To run Campus Connect locally on your computer:

#### Prerequisites:
- Python 3.7+ or Node.js installed
- Access to a terminal/command prompt

#### Using Python:
```bash
cd /path/to/campus-connect-app

# Python 3
python -m http.server 8000

# Python 2 (older)
python -m SimpleHTTPServer 8000
```

Then open: **http://localhost:8000**

#### Using Node.js (http-server):
```bash
# Install http-server globally
npm install -g http-server

# Start the server
cd /path/to/campus-connect-app
http-server

# Opens at http://localhost:8080 (or another port)
```

#### Using Live Server (VS Code):
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html`
3. Select **"Open with Live Server"**
4. Browser opens automatically

## 📡 Hosting Guide

### Option 1: Vercel (Recommended - Free & Easy)

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/campus-connect-app.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your app is live! (Gets a URL like: `campus-connect-app.vercel.app`)

3. **Custom Domain (Optional):**
   - In Vercel dashboard → Settings → Domains
   - Add your custom domain

### Option 2: Netlify (Free)

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect GitHub and select your repo
   - Click "Deploy site"

3. **Add custom domain:**
   - Domain settings → Add custom domain

### Option 3: GitHub Pages (Free)

1. **Create GitHub Pages repository:**
   - Go to [github.com/new](https://github.com/new)
   - Name: `yourusername.github.io`
   - Push your files to `main` branch

2. **Access your site:**
   - URL: `https://yourusername.github.io`

### Option 4: Traditional Web Hosting

**Requirements:**
- Web hosting account (GoDaddy, Bluehost, HostGator, etc.)
- FTP/SFTP access or file manager

**Steps:**
1. Download all files from the repository
2. Log into your hosting control panel
3. Upload files via FTP to public_html folder:
   ```
   index.html
   style.css
   script.js
   service-worker.js
   manifest.json
   ```
4. Access via your domain: `https://yoursite.com`

**Important:** Ensure HTTPS is enabled (most hosters provide free SSL certificates)

### Option 5: Docker (Advanced)

Create a `Dockerfile`:
```dockerfile
FROM node:16-alpine
WORKDIR /app
RUN npm install -g http-server
COPY . .
EXPOSE 8080
CMD ["http-server", "-p", "8080"]
```

Build and run:
```bash
docker build -t campus-connect .
docker run -p 8080:8080 campus-connect
```

### Option 6: AWS S3 + CloudFront

1. Create S3 bucket
2. Upload all files
3. Enable static website hosting
4. Set up CloudFront distribution
5. Point domain to CloudFront

(Detailed guide: [AWS Documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html))

## 📖 Usage

### Creating a Post
1. Click the **➕ New** button in the navigation
2. Enter a **title** (max 100 characters)
3. Select a **category** (Classes, Events, Study Groups, General)
4. Add a **description** (max 500 characters)
5. Click **📤 Post**

### Searching Posts
1. Click the **🔍 Search** icon in the header
2. Type keywords to filter posts
3. Results update in real-time

### Managing Posts
- **Edit** (✏️) - Click to modify your post
- **Delete** (🗑️) - Remove a post permanently
- **Filter by Category** - Use category buttons to view specific types

### Notifications
1. Enable notifications from your browser
2. You'll receive alerts when:
   - Study group posts are created
   - New events are announced
   - Someone replies to your topic

## 🛠️ Technologies

- **HTML5** - Semantic markup & accessibility
- **CSS3** - Modern styling with gradients & animations
- **JavaScript (Vanilla)** - No dependencies
- **Service Worker** - Offline functionality
- **LocalStorage** - Client-side data persistence
- **PWA** - Install as native app

## 📊 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome 60+ | ✅ Full | Recommended for PWA |
| Edge 79+ | ✅ Full | Full PWA support |
| Firefox 55+ | ✅ Full | Good support |
| Safari 11+ | ⚠️ Partial | Limited PWA support |
| Mobile Chrome | ✅ Full | Best mobile experience |
| Mobile Safari | ⚠️ Partial | Basic functionality |

## 🔐 Privacy & Data

- **All data stored locally** on your device (no server)
- **No tracking** - No analytics or user monitoring
- **No accounts needed** - Complete anonymity
- **Offline first** - Works without internet

## 🐛 Troubleshooting

### App won't install
- Ensure you're using HTTPS (required for PWA)
- Service Worker must be registered
- Clear browser cache and try again

### Posts not saving
- Check browser storage isn't disabled
- Clear cookies/cache
- Ensure JavaScript is enabled

### Search not working
- Refresh the page
- Check browser console for errors
- Ensure posts have content

### Offline mode fails
- Check service worker in DevTools
- Ensure all files are cached
- Clear service worker and reinstall

## 📝 Development

### Local Setup
```bash
git clone https://github.com/yourusername/campus-connect-app.git
cd campus-connect-app
python -m http.server 8000
```

### File Structure
```
campus-connect-app/
├── index.html          # Main HTML file
├── style.css           # Styling
├── script.js           # Application logic
├── service-worker.js   # Offline support
├── manifest.json       # PWA metadata
├── icons/              # App icons (optional)
│   ├── icon-192.png
│   ├── icon-512.png
│   └── favicon.svg
└── README.md           # This file
```

### Customization

**Change theme color:**
Edit `style.css`:
```css
:root {
  --primary: #007BFF; /* Change this color */
}
```

**Update app name:**
Edit `manifest.json`:
```json
{
  "name": "Your App Name",
  "short_name": "Your Name"
}
```

**Modify categories:**
Edit `script.js` and search for `CATEGORIES` array

## 🤝 Contributing

We welcome contributions! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👥 Support

For issues, questions, or feature requests:
- Open an [Issue on GitHub](https://github.com/yourusername/campus-connect-app/issues)
- Email: support@campusconnect.app

## 🙏 Acknowledgments

- Built with vanilla JavaScript (no frameworks)
- Icons from Unicode emoji library
- Inspired by campus community needs

---

**Happy connecting! 🎓** Let's build a better campus community together!
