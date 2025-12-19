# Render Deployment Guide

This guide will walk you through deploying your Car Pro Recharge application to Render.

## Prerequisites

- ✅ GitHub repository: `https://github.com/Sanjay006-SM/new-repo.git`
- ✅ MongoDB Atlas connection string
- 🔲 Render account (free): [Sign up here](https://dashboard.render.com/register)

---

## Part 1: Deploy Backend (Node.js API)

### Step 1: Create Web Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Click **"Build and deploy from a Git repository"** → **"Next"**
4. Connect your GitHub account if not already connected
5. Find and select: `Sanjay006-SM/new-repo`
6. Click **"Connect"**

### Step 2: Configure Backend Service

Fill in the following settings:

| Setting | Value |
|---------|-------|
| **Name** | `car-pro-backend` (or any name you prefer) |
| **Root Directory** | `frontback` |
| **Environment** | `Node` |
| **Region** | Choose closest to you (e.g., Singapore, Oregon) |
| **Branch** | `main` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | `Free` |

### Step 3: Add Environment Variables

Click **"Advanced"** → **"Add Environment Variable"** and add these:

| Key | Value | Notes |
|-----|-------|-------|
| `MONGO_URI` | Your MongoDB Atlas connection string | e.g., `mongodb+srv://username:password@cluster.mongodb.net/car_pro` |
| `JWT_SECRET` | Any secure random string | e.g., `mySecretKey123!@#` or generate one |
| `NODE_ENV` | `production` | |
| `PORT` | `5000` | Optional, Render auto-assigns port |

> [!IMPORTANT]
> Make sure your MongoDB Atlas cluster allows connections from anywhere (0.0.0.0/0) or add Render's IP addresses to the whitelist.

### Step 4: Deploy Backend

1. Click **"Create Web Service"**
2. Wait for deployment (usually 2-5 minutes)
3. Once deployed, you'll see a green **"Live"** status
4. **COPY YOUR BACKEND URL** - it will look like: `https://car-pro-backend.onrender.com`

### Step 5: Test Backend

Click on your backend URL and you should see:
```
Car Pro Backend is Running
```

---

## Part 2: Deploy Frontend (React App)

### Step 1: Update Frontend Configuration

Before deploying the frontend, you need to update the production environment file with your backend URL.

1. Open `car_pro/.env.production`
2. Replace `https://your-backend-url.onrender.com/api` with your actual backend URL from Part 1
3. Example: `REACT_APP_API_URL=https://car-pro-backend.onrender.com/api`
4. Save the file
5. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update production API URL"
   git push origin main
   ```

### Step 2: Create Static Site

1. In Render Dashboard, click **"New +"** → **"Static Site"**
2. Select your repository: `Sanjay006-SM/new-repo`
3. Click **"Connect"**

### Step 3: Configure Frontend Service

Fill in the following settings:

| Setting | Value |
|---------|-------|
| **Name** | `car-pro-frontend` |
| **Root Directory** | `car_pro` |
| **Branch** | `main` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `build` |

### Step 4: Add Environment Variable (Optional)

If you want to override the `.env.production` file, add:

| Key | Value |
|-----|-------|
| `REACT_APP_API_URL` | `https://car-pro-backend.onrender.com/api` |

### Step 5: Deploy Frontend

1. Click **"Create Static Site"**
2. Wait for deployment (usually 3-7 minutes)
3. Once deployed, you'll see a green **"Published"** status
4. Your frontend URL will look like: `https://car-pro-frontend.onrender.com`

---

## Part 3: Seed Database (Optional)

If you need to populate your database with initial data:

### Option 1: Using Render Shell

1. Go to your backend service in Render Dashboard
2. Click **"Shell"** tab
3. Run: `npm run seed`

### Option 2: Locally

1. Update your local `.env` file with the production MongoDB URI
2. Run: `npm run seed`
3. Restore your local `.env` to use localhost

---

## Part 4: Verification

### Test Your Deployed Application

1. **Open Frontend URL**: `https://car-pro-frontend.onrender.com`
2. **Test Registration**: Create a new account
3. **Test Login**: Log in with your credentials
4. **Test Plans**: Check if recharge plans are loading
5. **Test Recharge**: Try making a recharge
6. **Test History**: Verify recharge history is showing

### Common Issues & Solutions

#### Issue: "Failed to fetch" or CORS errors
**Solution**: 
- Ensure backend is running (check Render logs)
- Verify `REACT_APP_API_URL` is correct in frontend
- Check CORS is enabled in backend (already configured)

#### Issue: "Cannot connect to MongoDB"
**Solution**:
- Verify `MONGO_URI` environment variable is correct
- Check MongoDB Atlas network access allows 0.0.0.0/0
- Ensure database user has correct permissions

#### Issue: Frontend shows blank page
**Solution**:
- Check browser console for errors
- Verify build completed successfully in Render logs
- Clear browser cache and reload

#### Issue: "Free instance will spin down with inactivity"
**Note**: Render free tier services sleep after 15 minutes of inactivity. First request may take 30-60 seconds to wake up.

---

## Important URLs

After deployment, save these URLs:

- **Frontend**: `https://car-pro-frontend.onrender.com`
- **Backend**: `https://car-pro-backend.onrender.com`
- **Backend API**: `https://car-pro-backend.onrender.com/api`

---

## Updating Your Application

When you make changes to your code:

1. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your update message"
   git push origin main
   ```

2. Render will automatically detect changes and redeploy both services

---

## Environment Variables Reference

### Backend Environment Variables

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/car_pro
JWT_SECRET=your-secret-key-here
NODE_ENV=production
PORT=5000
```

### Frontend Environment Variables

```env
REACT_APP_API_URL=https://car-pro-backend.onrender.com/api
```

---

## Support

If you encounter any issues:
1. Check Render logs (Dashboard → Your Service → Logs)
2. Verify all environment variables are set correctly
3. Ensure MongoDB Atlas is accessible
4. Check browser console for frontend errors

---

**🎉 Congratulations!** Your full-stack application is now deployed on Render!
