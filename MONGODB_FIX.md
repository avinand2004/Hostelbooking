# MongoDB Connection Fix

## Issue
The backend cannot connect to MongoDB Atlas because your current IP address is not whitelisted.

## Quick Fix

### Option 1: Allow All IPs (Easiest for Development)
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Log in to your account
3. Select your cluster (Cluster0)
4. Click on "Network Access" in the left sidebar
5. Click "Add IP Address"
6. Click "Allow Access from Anywhere"
7. This will add `0.0.0.0/0` to the whitelist
8. Click "Confirm"
9. Wait 1-2 minutes for changes to take effect

### Option 2: Add Your Current IP (More Secure)
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Log in to your account
3. Select your cluster (Cluster0)
4. Click on "Network Access" in the left sidebar
5. Click "Add IP Address"
6. Click "Add Current IP Address"
7. Click "Confirm"
8. Wait 1-2 minutes for changes to take effect

## After Fixing

The backend will automatically restart (nodemon is watching for changes).
You should see:
```
Server running on port 5000
MongoDB Connected: cluster0-shard-00-00.a3aemi9.mongodb.net
```

## Current Status

✅ **Frontend:** Running on http://localhost:5173/
❌ **Backend:** Waiting for MongoDB connection
✅ **MongoDB URI:** Configured correctly
✅ **All other services:** Ready (Cloudinary, Razorpay)

## Test After Fix

Once MongoDB is connected, test the backend:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"message": "HostelFinder API is running!"}
```

## Alternative: Use Local MongoDB

If you prefer to use local MongoDB instead:

1. Install MongoDB locally
2. Start MongoDB service
3. Update Backend/.env:
   ```
   MONGODB_URI=mongodb://localhost:27017/hostelfinder
   ```
4. Backend will restart automatically
