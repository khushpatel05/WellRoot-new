# How to Start the Backend Server

## Quick Start Instructions

1. **Open a NEW terminal/command prompt window**

2. **Navigate to the backend folder:**
   ```bash
   cd "C:\All in One sem7\WellRoot\backend"
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **You should see output like:**
   ```
   MongoDB Connected: cluster0.ahakr.mongodb.net
   Server running in development mode on port 5000
   ```

5. **If you see MongoDB connection errors:**
   - Check your MongoDB Atlas connection string in `.env`
   - Make sure your IP is whitelisted in MongoDB Atlas
   - Verify your username and password are correct

6. **Keep this terminal window open** - the server needs to keep running

7. **Test the server:**
   - Open browser and go to: `http://localhost:5000/api/health`
   - You should see: `{"success":true,"message":"WellRoot API is running",...}`

## Common Issues

### Issue: "MongoServerError: bad auth"
- **Solution:** Check your MongoDB Atlas username and password in the connection string

### Issue: "MongooseServerSelectionError"
- **Solution:** 
  1. Go to MongoDB Atlas → Network Access
  2. Click "Add IP Address"
  3. Click "Allow Access from Anywhere" (0.0.0.0/0) for development
  4. Wait 1-2 minutes for changes to take effect

### Issue: Port 5000 already in use
- **Solution:** 
  - Change PORT in `.env` to another number (e.g., 5001)
  - Or kill the process using port 5000

### Issue: "Cannot find module"
- **Solution:** Run `npm install` in the backend folder

## Your Current Configuration

- **Port:** 5000
- **MongoDB:** Atlas (cluster0.ahakr.mongodb.net)
- **Frontend URL:** http://localhost:8080

## Once Server is Running

✅ The frontend can now connect to the backend
✅ You can test signup/login from your frontend
✅ API will be available at: `http://localhost:5000/api`


