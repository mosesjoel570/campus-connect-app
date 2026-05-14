#!/bin/bash

# Campus Connect - Setup Script
# Automatically sets up project for deployment

echo "🚀 Campus Connect Setup Script"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Initialize project
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Choose deployment option:"
echo "   - Firebase (easiest): Read FIREBASE_QUICK_START.md"
echo "   - Node.js + MongoDB: Read DATABASE_AND_DEPLOYMENT_GUIDE.md"
echo "   - Vercel: npm run deploy"
echo ""
echo "2. Setup environment variables:"
echo "   cp .env.example .env"
echo "   # Edit .env with your configuration"
echo ""
echo "3. Push to GitHub:"
echo "   git init"
echo "   git add ."
echo "   git commit -m 'Initial commit'"
echo "   git remote add origin https://github.com/YOUR_USERNAME/campus-connect-app.git"
echo "   git push -u origin main"
echo ""
echo "4. Deploy:"
echo "   firebase deploy  (for Firebase)"
echo "   npm run deploy   (for Node.js)"
echo "   vercel           (for Vercel)"
echo ""
echo "Happy coding! 🎉"
