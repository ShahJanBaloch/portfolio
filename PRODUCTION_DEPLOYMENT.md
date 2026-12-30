# 🚀 Production Deployment Guide

## ✅ Pre-Deployment Checklist

- [x] Frontend build passes (`npm run build:client`)
- [x] Backend build passes (`npm run build:server`)
- [x] TypeScript typecheck passes (`npm run typecheck`)
- [x] All environment variables configured
- [x] MongoDB Atlas cluster active
- [x] IP whitelist set to `0.0.0.0/0`
- [x] JWT_SECRET is a secure random string
- [x] Admin password changed from default

---

## 🔐 Production Environment Variables

### Backend (Render)

```env
# Server
PORT=3001
NODE_ENV=production

# Client
CLIENT_URL=https://your-portfolio.vercel.app

# Database
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.rw5hc6y.mongodb.net/portfolio?retryWrites=true&w=majority

# Security
JWT_SECRET=<GENERATE-64-CHAR-RANDOM-STRING-HERE>
JWT_EXPIRES_IN=7d
COOKIE_NAME=jwt

# Admin
ADMIN_USERNAME=shahjahan
ADMIN_PASSWORD=<STRONG-UNIQUE-PASSWORD>

# Email (Optional)
SMTP_HOST=smtp.resend.com
SMTP_PORT=587
SMTP_USER=resend
SMTP_PASS=<YOUR-RESEND-API-KEY>
CONTACTEMAIL=your@email.com

# Cloudinary (Optional)
CLOUDINARY_CLOUD_NAME=<cloud-name>
CLOUDINARY_API_KEY=<api-key>
CLOUDINARY_API_SECRET=<api-secret>
```

### Frontend (Vercel)

```env
VITE_API_URL=https://your-backend.onrender.com
```

---

## 🔑 Generate Secure JWT Secret

Run this in terminal to generate a secure secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 📦 Deployment Steps

### 1. Push Code to GitHub
```bash
git add .
git commit -m "Production ready"
git push origin main
```

### 2. Deploy Frontend to Vercel
- Go to https://vercel.com/new
- Import your repository
- Set build command: `npm run build`
- Set output directory: `client/dist`
- Add `VITE_API_URL` environment variable
- Click "Deploy"

### 3. Deploy Backend to Render
- Go to https://dashboard.render.com/new/web-service
- Import your repository
- Configure:
  - **Runtime**: Node 20
  - **Build Command**: `cd server && npm install && npm run build`
  - **Start Command**: `cd server && npm start`
- Add all environment variables
- Click "Create Web Service"

### 4. Seed Production Database
```bash
curl https://your-backend.onrender.com/api/seed
```

---

## 🔒 Production Security Hardening

1. **Rotate JWT_SECRET** - Use a unique random string
2. **Change admin password** - Use a strong unique password
3. **Enable MongoDB Atlas backups** - Automated daily backups
4. **Set up Render health checks** - `/api/health` endpoint
5. **Enable Vercel HTTPS** - Auto-enabled by default
6. **Set cookie security** - Already configured with `secure: production`

---

## 📊 Post-Deployment Verification

1. **Visit frontend**: https://your-portfolio.vercel.app
2. **Test API health**: `curl https://your-backend.onrender.com/api/health`
3. **Test login**: Go to `/admin/login` and sign in
4. **Verify dashboard stats** - All numbers should appear
5. **Test contact form** - Submit a test message
6. **Test navigation** - All pages should load without errors

---

## 🚨 Monitoring & Alerts

- **Render Dashboard** - Backend uptime monitoring
- **Vercel Analytics** - Frontend performance metrics
- **MongoDB Atlas** - Database performance and slow queries
- **Error tracking** - Add Sentry for production error tracking

---

## 💰 Cost Estimate

| Service | Tier | Monthly Cost |
|---------|------|--------------|
| Vercel | Hobby | $0 |
| Render | Starter | $7 |
| MongoDB Atlas | M0 Free | $0 |
| Cloudinary | Free | $0 |
| **Total** | | **~$7/month** |