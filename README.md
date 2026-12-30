# Shah Jan Portfolio

A full-stack portfolio website built with React, TypeScript, Node.js, Express, and MongoDB.

## 🚀 Technology Stack

**Frontend:**
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS + shadcn/ui
- Framer Motion (animations)
- React Router (navigation)
- React Hook Form + Zod (validation)

**Backend:**
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Zod Validation
- Helmet (security)
- Rate Limiting

**Infrastructure:**
- MongoDB Atlas (database)
- Cloudinary (image storage)
- Vercel (frontend hosting)
- Render (backend hosting)

## 🏗️ Architecture

```
┌─────────────┐     ┌─────────────┐     ┌──────────────┐
│   Vercel    │────▶│   Render    │────▶│  MongoDB     │
│  (Frontend) │     │  (Backend)  │     │    Atlas     │
└─────────────┘     └─────────────┘     └──────────────┘
                           │
                    ┌──────┴──────┐
                    ▼              ▼
              Cloudinary        SMTP Email
              (Images)        (Contact Form)
```

## 📋 Prerequisites

- Node.js 18+
- npm 9+
- MongoDB Atlas account
- Vercel account (for frontend deployment)
- Render account (for backend deployment)

## 🛠️ Local Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd Portfolio
```

2. **Install dependencies**
```bash
npm run install:all
```

3. **Configure environment variables**

Copy `.env.example` to `server/.env` and fill in values:
```bash
cp .env.example server/.env
```

4. **Start development servers**
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## 🔐 Environment Variables

### Server (`server/.env`)

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port (default: 3001) | No |
| `NODE_ENV` | `development` or `production` | Yes |
| `CLIENT_URL` | Frontend URL (CORS origin) | Yes |
| `MONGODB_URI` | MongoDB Atlas connection string | Yes |
| `JWT_SECRET` | Random 64-char string for JWT signing | Yes |
| `JWT_EXPIRES_IN` | JWT expiration (e.g., `7d`) | Yes |
| `COOKIE_NAME` | Cookie name for auth | Yes |
| `ADMIN_USERNAME` | Admin panel username | Yes |
| `ADMIN_PASSWORD` | Admin panel password | Yes |
| `SMTP_HOST` | SMTP server for contact form | No |
| `SMTP_PORT` | SMTP port | No |
| `SMTP_USER` | SMTP username | No |
| `SMTP_PASS` | SMTP password | No |
| `CONTACTEMAIL` | Email to receive contact messages | No |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | No |
| `CLOUDINARY_API_KEY` | Cloudinary API key | No |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | No |

## 🗄️ Database Setup

1. **Create MongoDB Atlas cluster**
   - Go to https://cloud.mongodb.com
   - Create a free M0 cluster
   - Set IP whitelist to `0.0.0.0/0`
   - Create database user

2. **Seed database**
   ```bash
   curl http://localhost:3001/api/seed
   ```
   This will create sample projects, skills, certificates, and the admin user.

## 📝 Development Commands

```bash
# Start both frontend and backend
npm run dev

# Start only frontend
npm run dev:client

# Start only backend
npm run dev:server

# Build for production
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint
```

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run backend tests
cd server && npm test

# Run frontend tests
cd client && npm test
```

## 🚢 Deployment

### Frontend (Vercel)

1. Push code to GitHub/GitLab
2. Connect repository to Vercel
3. Configure environment variables:
   - `VITE_API_URL`: Backend API URL (e.g., `https://your-backend.onrender.com`)
4. Deploy - Vercel will auto-detect Vite configuration

**Vercel Settings:**
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### Backend (Render)

1. Create new "Web Service" on Render
2. Connect repository
3. Configure:
   - **Runtime**: `Node`
   - **Build Command**: `cd server && npm install && npm run build`
   - **Start Command**: `cd server && npm start`
   - **Plan**: `Starter` (free tier works for small traffic)
4. Add all environment variables from `server/.env`
5. Deploy

**Important Render Environment Variables:**
- `NODE_ENV=production`
- `CLIENT_URL=https://your-frontend.vercel.app`
- `MONGODB_URI=<your-atlas-connection-string>`
- `JWT_SECRET=<random-64-char-string>`

### MongoDB Atlas Configuration

For production:
1. Ensure IP whitelist includes Render's IP range (or `0.0.0.0/0` for simplicity)
2. Create a dedicated database user with strong password
3. Enable database backups

### Cloudinary Setup (Optional)

1. Create free account at https://cloudinary.com
2. Copy API credentials to `.env`
3. This enables image uploads from admin panel

## 🔑 Admin Access

After seeding, access admin panel:
- URL: `http://localhost:5173/admin/login`
- Default username: `shahjahan`
- Default password: `Aliya44!`

Change these credentials in production!

## 🔒 Security Features

- **Helmet.js** - Security headers
- **CORS** - Restricted to trusted origins
- **Rate Limiting** - 100 requests per 15 minutes
- **JWT Authentication** - HttpOnly, Secure cookies in production
- **Zod Validation** - All API inputs validated
- **Password Hashing** - bcrypt with salt rounds
- **NoSQL Injection Protection** - Mongoose schema validation

## 📊 Performance

- **Code Splitting** - Lazy loaded admin routes
- **Bundle Size** - ~300KB main bundle
- **Lazy Loading** - Components loaded on demand
- **Image Optimization** - Cloudinary responsive images
- **Framer Motion** - GPU-accelerated animations

## 🐛 Troubleshooting

### MongoDB Connection Errors
- Verify IP whitelist includes your current IP
- Check connection string format (use `mongodb+srv://` for Atlas)
- Ensure cluster status is "Running" in Atlas dashboard

### Admin Login Issues
- Restart backend server to reload `.env`
- Verify `JWT_SECRET` is set correctly
- Clear browser cookies

### Frontend API Errors
- Check Vite proxy configuration in `vite.config.ts`
- Ensure backend is running on port 3001
- Verify CORS origin matches `CLIENT_URL`

## 📄 License

MIT License - see LICENSE file for details.