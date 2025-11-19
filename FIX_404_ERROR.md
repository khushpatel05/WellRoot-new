# Fix: POST /api/personalizations 404 Error

## Problem
Getting `404 (Not Found)` when submitting the personalization form.

## Root Cause
The backend server needs to be **restarted** after adding new routes. The route file exists but isn't loaded until the server restarts.

## Solution - Step by Step

### Step 1: Stop the Backend Server
1. Find the terminal/command prompt where your backend server is running
2. Press `Ctrl + C` to stop it
3. Wait for it to fully stop

### Step 2: Restart the Backend Server
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Start the server:
   ```bash
   npm run dev
   ```
   OR if using nodemon:
   ```bash
   npm start
   ```

### Step 3: Verify Server Started Correctly
When the server starts, you should see in the console:
```
=== Registered API Routes ===
  GET  /api/health
  POST /api/auth/signup
  POST /api/auth/login
  GET  /api/auth/me
  GET  /api/personalizations (test)
  POST /api/personalizations
================================

Server running in development mode on port 5000
```

**If you DON'T see this**, there's an error. Check for:
- Import errors
- MongoDB connection errors
- Syntax errors in route files

### Step 4: Test the Route
Open your browser and go to:
```
http://localhost:5000/api/personalizations
```

You should see:
```json
{
  "success": true,
  "message": "Personalization API is working",
  "endpoint": "/api/personalizations"
}
```

If you see this, the route is working! ✅

### Step 5: Test from Frontend
1. Go to your frontend app
2. Navigate to a plan's "Start Plan" page
3. Fill out the "Tailor Your Blueprint" form
4. Submit it

It should now work! 🎉

## Still Not Working?

### Check 1: Is the server running?
- Open: `http://localhost:5000/api/health`
- Should return: `{"success":true,"message":"WellRoot API is running"}`

### Check 2: Check server console logs
When you submit the form, you should see in the backend console:
```
POST /api/personalizations
Personalization POST request received: { ... }
```

If you see:
```
⚠️  404 - Route not found: POST /api/personalizations
```
The route is NOT registered. The server wasn't restarted properly.

### Check 3: Verify file exists
Make sure this file exists:
- `backend/routes/personalization.js` ✅
- `backend/models/Personalization.js` ✅

### Check 4: Check for import errors
Look in the server console for any errors like:
- `Cannot find module`
- `SyntaxError`
- `ReferenceError`

### Check 5: MongoDB connection
Make sure MongoDB is running and connected. You should see a connection message in the server console.

### Check 6: Port conflict
Make sure nothing else is using port 5000:
```bash
# Windows PowerShell
netstat -ano | findstr :5000

# If something is using it, either:
# 1. Stop that process
# 2. Change PORT in backend/.env
```

## Quick Test Commands

### Test GET route (in browser):
```
http://localhost:5000/api/personalizations
```

### Test POST route (using curl):
```bash
curl -X POST http://localhost:5000/api/personalizations ^
  -H "Content-Type: application/json" ^
  -d "{\"planId\":\"test\",\"planTitle\":\"Test\",\"ageGroup\":\"adults\",\"startDate\":\"2024-12-15\",\"goalFocus\":\"energy\",\"activityWindow\":\"morning\",\"mealStructure\":\"3meal\",\"nonNegotiables\":\"\",\"coachingPreferences\":[]}"
```

## Common Mistakes

1. ❌ **Not restarting the server** - Most common issue!
2. ❌ **Server running on wrong port** - Check PORT in .env
3. ❌ **MongoDB not connected** - Check connection string
4. ❌ **Typo in route path** - Should be `/api/personalizations`
5. ❌ **CORS blocking** - Check CORS settings (should allow localhost)

## Still Stuck?

1. Check the backend server console for errors
2. Verify all files exist and are correct
3. Make sure you're testing on the correct port
4. Try the test route in browser first (GET request)
5. Check browser Network tab to see the exact request being made

