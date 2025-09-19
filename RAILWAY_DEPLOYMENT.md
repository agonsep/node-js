# 🚀 Railway Deployment Guide

This guide will help you deploy your EV Charger Admin Panel to Railway.

## 📋 Prerequisites

1. **Railway Account**: Sign up at [railway.app](https://railway.app)
2. **GitHub Repository**: Your code should be in a GitHub repository
3. **Railway CLI** (optional): `npm install -g @railway/cli`

## 🔧 Deployment Steps

### 1. Prepare Your Repository

Make sure all files are committed and pushed to GitHub:

```bash
git add .
git commit -m "Prepare for Railway deployment"
git push origin main
```

### 2. Deploy to Railway

#### Option A: Using Railway Dashboard (Recommended)

1. Go to [railway.app](https://railway.app) and sign in
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Choose your repository: `second-app`
5. Railway will automatically detect it's a Next.js app

#### Option B: Using Railway CLI

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize and deploy
railway link
railway up
```

### 3. Configure Environment Variables

In your Railway project dashboard:

1. Go to **"Variables"** tab
2. Add these environment variables:

```
NODE_ENV=production
DATABASE_PATH=/app/data/database.sqlite
NEXT_TELEMETRY_DISABLED=1
```

### 4. Add Persistent Storage (Important!)

Your SQLite database needs persistent storage:

1. In Railway dashboard, go to your service
2. Click **"Settings"** tab
3. Scroll to **"Volume"**
4. Click **"Add Volume"**
5. Set:
   - **Mount Path**: `/app/data`
   - **Size**: 1GB (should be plenty for your database)

### 5. Configure Custom Domain (Optional)

1. In Railway dashboard, go to **"Settings"**
2. Scroll to **"Public Networking"**
3. Click **"Generate Domain"** for a free `railway.app` subdomain
4. Or add your custom domain if you have one

## 🏗️ What Happens During Deployment

1. **Build Phase**: Railway runs `npm run build`
2. **Post-Build**: Automatically runs `npm run postbuild` which sets up your database
3. **Start Phase**: Railway runs `npm start` to serve your app

## 📁 File Structure for Deployment

Your app includes these Railway-specific files:

```
second-app/
├── railway.json              # Railway configuration
├── .env.example              # Environment variables template
├── scripts/
│   └── setup-production-db.js # Database initialization
└── package.json              # Updated with postbuild script
```

## 🔍 Troubleshooting

### Database Issues
- Make sure you added the volume mount to `/app/data`
- Check that `DATABASE_PATH=/app/data/database.sqlite` is set in environment variables

### Build Failures
- Check the build logs in Railway dashboard
- Ensure all dependencies are in `package.json`

### App Not Starting
- Verify `npm start` works locally: `npm run build && npm start`
- Check Railway logs for error messages

## 🎯 Post-Deployment

After successful deployment:

1. ✅ Your app will be live at `https://your-app.railway.app`
2. ✅ Database will be automatically created with sample EV charger data
3. ✅ You can manage users and products through the admin interface
4. ✅ All data persists between deployments (thanks to the volume mount)

## 🔄 Updating Your App

To deploy updates:

1. Make your changes locally
2. Test with `npm run dev`
3. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update feature X"
   git push origin main
   ```
4. Railway automatically deploys the changes!

## 💡 Pro Tips

- **Environment Variables**: Railway automatically restarts when you change environment variables
- **Logs**: Use Railway dashboard "Deployments" tab to view build and runtime logs
- **Database Backup**: Your database persists in the volume, but consider periodic backups for important data
- **Custom Domain**: Free `.railway.app` domains work great, but custom domains give a professional touch

## 🆘 Support

If you run into issues:
- Check Railway documentation: [docs.railway.app](https://docs.railway.app)
- Railway Discord community
- GitHub issues in your repository

---

**🎉 Your EV Charger Admin Panel is now ready for the cloud!**