# Shah Jan Portfolio

A full-stack portfolio website built with React, TypeScript, Node.js, Express, and MongoDB.

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, TypeScript, MongoDB, Mongoose
- **Authentication**: JWT with HTTP-only cookies
- **Validation**: Zod
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with animations

## Architecture

- **Client**: Single Page Application (SPA) with React Router
- **Server**: RESTful API with Express
- **Database**: MongoDB with Mongoose ODM
- **Admin**: Protected routes with JWT authentication
- **Public**: SEO-optimized public portfolio pages

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

## Local Setup

```bash
# Clone the repository
git clone <repository-url>
cd Portfolio

# Install dependencies
cd client && npm install
cd ../server && npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration
```

## Environment Variables

```bash
# Server Configuration
PORT=3001
NODE_ENV=development

# Client Configuration
CLIENT_URL=http://localhost:5173

# Database
MONGODB_URI=mongodb://localhost:27017/portfolio

# Security
JWT_SECRET=your_secure_jwt_secret_here
JWT_EXPIRES_IN=7d
COOKIE_NAME=jwt

# Email
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password
CONTACT_EMAIL=contact@example.com

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Database Setup

1. Start MongoDB locally or create a MongoDB Atlas cluster
2. Set MONGODB_URI in your .env file
3. The server will auto-connect on startup

## Seed Instructions

1. Start the backend server
2. Log in to admin panel at `/admin/login`
3. Go to Dashboard → Click "Seed Sample Data" button
4. This will populate the database with sample projects, skills, and certificates

## Development Commands

```bash
# Start client dev server (port 5173)
cd client && npm run dev

# Start server dev server (port 3001)
cd server && npm run dev

# Run type checks
cd client && npm run typecheck
cd server && npm run typecheck

# Run linting
cd client && npm run lint
cd server && npm run lint
```

## Testing Commands

```bash
# Run frontend tests
cd client && npm run test

# Run backend tests
cd server && npm run test

# Run tests in watch mode
cd client && npm run test:watch
cd server && npm run test:watch
```

## Build Commands

```bash
# Build frontend for production
cd client && npm run build

# Build backend for production
cd server && npm run build
```

## Vercel Deployment (Frontend)

1. Push code to GitHub/GitLab
2. Connect repository to Vercel
3. Set environment variables:
   - VITE_API_URL=https://your-render-app.onrender.com/api
4. Deploy - Vercel will auto-detect Vite configuration

## Render Deployment (Backend)

1. Push code to GitHub/GitLab
2. Create new Web Service on Render
3. Root directory: `server`
4. Build command: `npm install && npm run build`
5. Start command: `node dist/server.js`
6. Set all environment variables from .env
7. Deploy

## MongoDB Atlas Configuration

1. Create free cluster at mongodb.com/cloud/atlas
2. Add IP whitelist entry: 0.0.0.0/0
3. Create database user with read/write permissions
4. Copy connection string to MONGODB_URI in .env
5. Replace password and database name in connection string

## Cloudinary Setup

1. Create free account at cloudinary.com
2. Copy Cloud Name, API Key, API Secret
3. Add these to your server environment variables
4. Used for certificate and project image uploads

## Admin Creation

The server automatically creates an initial admin user on first startup:
- Email: admin@portfolio.com
- Password: admin123

**Important**: Change the default password immediately after first login.

## Troubleshooting

- **CORS Errors**: Ensure CLIENT_URL matches your frontend origin exactly
- **MongoDB Connection**: Check IP whitelist settings in MongoDB Atlas
- **Build Failures**: Run `npm run typecheck` to see TypeScript errors
- **Login Issues**: Verify JWT_SECRET is set and cookies are being sent with credentials

## Security Features

- Helmet.js for security headers
- CORS with origin validation
- Rate limiting (100 requests per 15 minutes)
- HTTP-only secure cookies in production
- JWT authentication for admin routes
- Zod validation on all API inputs
- Password hashing with bcrypt
- NoSQL injection protection via Mongoose