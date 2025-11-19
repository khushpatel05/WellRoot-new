# Backend Setup Guide

Follow these steps to set up and run the WellRoot backend server.

## Step 1: Install Dependencies

Navigate to the backend directory and install all required packages:

```bash
cd backend
npm install
```

## Step 2: Set Up MongoDB

You have two options for MongoDB:

### Option A: Local MongoDB

1. **Install MongoDB** on your system:
   - Windows: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Mac: `brew install mongodb-community`
   - Linux: Follow [MongoDB Installation Guide](https://docs.mongodb.com/manual/installation/)

2. **Start MongoDB service**:
   - Windows: MongoDB should start automatically as a service
   - Mac/Linux: `brew services start mongodb-community` or `sudo systemctl start mongod`

3. **Verify MongoDB is running**:
   ```bash
   mongosh
   ```

### Option B: MongoDB Atlas (Cloud - Recommended for beginners)

1. **Create a free account** at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)

2. **Create a new cluster** (choose the FREE tier)

3. **Create a database user**:
   - Go to "Database Access" → "Add New Database User"
   - Choose "Password" authentication
   - Create username and password (save these!)

4. **Whitelist your IP address**:
   - Go to "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0) for development
   - Or add your specific IP address

5. **Get your connection string**:
   - Go to "Database" → "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `wellroot` (or your preferred database name)

## Step 3: Configure Environment Variables

1. **Copy the example environment file**:
   ```bash
   cp env.example .env
   ```

2. **Edit the `.env` file** with your configuration:

   ```env
   PORT=5000
   NODE_ENV=development
   
   # For local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/wellroot
   
   # OR for MongoDB Atlas (replace with your connection string):
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/wellroot?retryWrites=true&w=majority
   
   # Generate a strong random string for production
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   
   FRONTEND_URL=http://localhost:5173
   ```

3. **Generate a secure JWT secret** (for production):
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

## Step 4: Start the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server should start on `http://localhost:5000` (or the PORT you specified).

You should see:
```
MongoDB Connected: localhost (or your Atlas cluster)
Server running in development mode on port 5000
```

## Step 5: Test the API

You can test the API using:

1. **Browser**: Visit `http://localhost:5000/api/health`
   - Should return: `{"success":true,"message":"WellRoot API is running",...}`

2. **Postman/Thunder Client**: Test the endpoints:
   - POST `http://localhost:5000/api/auth/signup`
   - POST `http://localhost:5000/api/auth/login`

3. **Frontend**: Make sure your frontend is configured to use the API URL

## Troubleshooting

### MongoDB Connection Issues

- **Error: "MongoServerError: bad auth"**
  - Check your MongoDB username and password
  - Verify database user has proper permissions

- **Error: "MongooseServerSelectionError"**
  - Check if MongoDB is running (local) or cluster is accessible (Atlas)
  - Verify your IP is whitelisted (Atlas)
  - Check your connection string

- **Error: "ECONNREFUSED"**
  - MongoDB service is not running
  - Check MongoDB is installed and started

### Port Already in Use

- Change the PORT in `.env` file
- Or kill the process using port 5000:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:5000 | xargs kill
  ```

### Module Not Found Errors

- Make sure you ran `npm install` in the backend directory
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

## Next Steps

1. Test signup and login from the frontend
2. Check MongoDB to see if users are being created
3. Verify JWT tokens are being generated and stored

## Production Checklist

Before deploying to production:

- [ ] Use a strong, randomly generated JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Use MongoDB Atlas or a managed MongoDB service
- [ ] Set up proper CORS origins (not * or 0.0.0.0/0)
- [ ] Add rate limiting
- [ ] Set up HTTPS
- [ ] Add input sanitization
- [ ] Set up error logging
- [ ] Add email verification
- [ ] Set up password reset functionality


