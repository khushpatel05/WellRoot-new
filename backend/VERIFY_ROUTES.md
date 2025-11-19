# Verifying Personalization Routes

## Step 1: Restart the Backend Server

**IMPORTANT:** After adding new routes, you MUST restart the backend server.

1. Stop the current server (press `Ctrl+C` in the terminal where it's running)
2. Start it again:
   ```bash
   npm run dev
   ```

## Step 2: Check Server Startup Logs

When the server starts, you should see:
```
=== Registered API Routes ===
  GET  /api/health
  POST /api/auth/signup
  POST /api/auth/login
  GET  /api/auth/me
  GET  /api/personalizations (test)
  POST /api/personalizations
================================
```

If you see an error about importing personalization routes, check:
- The file `routes/personalization.js` exists
- There are no syntax errors in the file
- MongoDB connection is working

## Step 3: Test the Route

### Test 1: GET Request (Test Route)
Open in browser or use curl:
```
http://localhost:5000/api/personalizations
```

Expected response:
```json
{
  "success": true,
  "message": "Personalization API is working",
  "endpoint": "/api/personalizations"
}
```

### Test 2: POST Request
Use Postman, curl, or the frontend form:

```bash
curl -X POST http://localhost:5000/api/personalizations \
  -H "Content-Type: application/json" \
  -d '{
    "planId": "test-1",
    "planTitle": "Test Plan",
    "ageGroup": "adults",
    "startDate": "2024-01-15",
    "goalFocus": "energy",
    "activityWindow": "morning",
    "mealStructure": "3meal",
    "nonNegotiables": "No dairy",
    "coachingPreferences": []
  }'
```

## Step 4: Check Console Logs

When you make a request, you should see in the server console:
```
POST /api/personalizations
Personalization POST request received: { ... }
```

If you see:
```
⚠️  404 - Route not found: POST /api/personalizations
```

This means:
- The route is NOT registered (server wasn't restarted)
- OR there's an import error preventing the route from loading

## Troubleshooting

### Issue: Still getting 404 after restart
1. Check if MongoDB is connected (look for connection success message)
2. Check for any import errors in the console
3. Verify the route file exists: `backend/routes/personalization.js`
4. Check the server is running on the correct port (default: 5000)

### Issue: Import Error
If you see an error like "Cannot find module", check:
- File path is correct: `./routes/personalization.js`
- File extension is `.js` (not `.ts`)
- File exports default: `export default router;`

### Issue: CORS Error
The server is configured to allow localhost origins. If you see CORS errors:
- Check your frontend URL matches one of the allowed origins
- Verify `VITE_API_URL` in frontend `.env` is `http://localhost:5000/api`

