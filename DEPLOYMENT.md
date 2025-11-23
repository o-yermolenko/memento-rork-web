# Deployment Guide - Memento Rork Web

## ✅ Git Repository Initialized

Your local Git repository has been initialized and the initial commit has been made.

## 🚀 Deploy to GitHub

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository name: `memento-rork-web` (or `memento-rork-web-app`)
4. Description: "Memento Rork Web - Wellness Platform"
5. Choose **Private** or **Public** (your choice)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **"Create repository"**

### Step 2: Connect and Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
cd "/Users/oleksiiyermolenko/Library/CloudStorage/GoogleDrive-oleksii.yermolenko@flyerone.vc/My Drive/OY/Projects/7. Cursor Test/Memento Rork/mementa-web"

# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/memento-rork-web.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**If you're using SSH instead of HTTPS:**
```bash
git remote add origin git@github.com:YOUR_USERNAME/memento-rork-web.git
git push -u origin main
```

## 🌐 Deploy to Hosting Platform

### Option 1: Vercel (Recommended - Easiest)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `memento-rork-web` repository
4. Vercel will auto-detect:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **"Deploy"**
6. Your app will be live in ~2 minutes at: `https://memento-rork-web.vercel.app`

**Auto-deployment:** Every time you push to GitHub, Vercel will automatically rebuild and deploy.

### Option 2: Netlify

1. Go to [netlify.com](https://netlify.com) and sign in with GitHub
2. Click **"Add new site"** → **"Import an existing project"**
3. Select your `memento-rork-web` repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **"Deploy site"**
6. Your app will be live at: `https://random-name.netlify.app`

### Option 3: GitHub Pages

1. In your GitHub repository, go to **Settings** → **Pages**
2. Source: **GitHub Actions**
3. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v3
      - uses: actions/upload-pages-artifact@v2
        with:
          path: dist
      - uses: actions/deploy-pages@v2
```

4. Your app will be live at: `https://YOUR_USERNAME.github.io/memento-rork-web`

## 📝 Future Updates

After making changes to your code:

```bash
# Make your changes, then:
git add .
git commit -m "Description of your changes"
git push
```

If connected to Vercel/Netlify, deployment happens automatically!

## 🔒 Environment Variables (if needed later)

If you add environment variables:
- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Environment Variables

## 📊 Build Status

Your project is ready to deploy:
- ✅ Git initialized
- ✅ Initial commit made
- ✅ Build script configured (`npm run build`)
- ✅ Output directory: `dist/`

## 🎯 Quick Deploy Checklist

- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Connect to Vercel/Netlify
- [ ] Verify deployment
- [ ] Share your live URL!

---

**Need help?** Check the hosting platform's documentation or reach out for support.

