# WellRoot Backend Setup - Quick Start

This document provides a quick overview of the backend setup. For detailed instructions, see `backend/SETUP.md`.

## Quick Setup (5 minutes)

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Set Up MongoDB

**Option A: Local MongoDB**
- Install MongoDB on your system
- Start MongoDB service
- Use connection string: `mongodb://localhost:27017/wellroot`

**Option B: MongoDB Atlas (Recommended)**
- Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get your connection string

### 3. Configure Environment
```bash
cd backend
cp env.example .env
```

Edit `.env` file:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_key
FRONTEND_URL=http://localhost:8080
```

### 4. Start the Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)
- `GET /api/health` - Health check

## Frontend Integration

The frontend is already configured to connect to the backend. Make sure:

1. Backend is running on port 5000
2. Frontend is running on port 8080
3. MongoDB is connected

## Testing

1. Start the backend: `cd backend && npm run dev`
2. Start the frontend: `npm run dev`
3. Visit `http://localhost:8080/signup` to create an account
4. Visit `http://localhost:8080/login` to login

## Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── middleware/
│   ├── auth.js            # JWT authentication
│   └── errorHandler.js    # Error handling
├── models/
│   └── User.js            # User schema
├── routes/
│   └── auth.js            # Auth routes
├── utils/
│   └── generateToken.js   # JWT generation
├── server.js              # Main server file
├── package.json
└── .env                   # Environment variables
```

## Need Help?

See `backend/SETUP.md` for detailed setup instructions and troubleshooting.


