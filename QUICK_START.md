# Quick Start Guide

Get the Hostel Booking Application up and running in minutes.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)
- Razorpay account (for payments)

## Backend Setup

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd Client/hostelapp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Default User Accounts

After setting up, you can create accounts with different roles:

### Admin Account
- Register through the application
- Manually update the role in MongoDB to 'admin'

### Owner Account
- Register as Owner through `/register/owner`
- Can create and manage hostels

### Student Account
- Register as Student through `/register/student`
- Can browse hostels, make bookings, and write reviews

## Testing the Application

### 1. Authentication
- Visit `http://localhost:5173`
- Click "Get Started" or "Login"
- Register a new account or login

### 2. Student Flow
- Browse available hostels
- View hostel details
- Make a booking
- Complete payment
- Write a review after booking

### 3. Owner Flow
- Create a new hostel
- Manage hostel details
- View bookings for your hostels
- Track transactions
- Respond to reviews

### 4. Admin Flow
- View all users
- Manage all hostels
- Monitor all bookings
- Review all transactions
- Moderate reviews

## API Testing

The backend includes a health check endpoint:
```
GET http://localhost:5000/api/health
```

## Common Issues

### Backend won't start
- Check MongoDB connection string
- Ensure MongoDB is running
- Verify all environment variables are set

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check CORS configuration in backend
- Verify axios baseURL in `Client/hostelapp/src/api/axios.js`

### Image uploads failing
- Verify Cloudinary credentials
- Check file size limits
- Ensure proper file format (jpg, png, etc.)

### Payment integration not working
- Verify Razorpay credentials
- Check Razorpay dashboard for test mode
- Ensure proper webhook configuration

## Project Structure

```
Hostelbooking/
├── Backend/
│   ├── config/          # Database and configuration
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Auth and error handling
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── utils/           # Helper functions
│   └── index.js         # Entry point
│
└── Client/hostelapp/
    ├── src/
    │   ├── api/         # API services
    │   ├── components/  # Reusable components
    │   ├── hooks/       # Custom React hooks
    │   ├── pages/       # Page components
    │   ├── store/       # Redux store
    │   ├── utils/       # Utility functions
    │   ├── App.jsx      # Main app component
    │   └── main.jsx     # Entry point
    └── package.json
```

## Next Steps

1. Configure your environment variables
2. Start both backend and frontend servers
3. Create test accounts for each role
4. Test the complete booking flow
5. Configure payment gateway for production
6. Set up proper image storage limits
7. Configure email notifications (optional)
8. Set up monitoring and logging

## Support

For detailed API documentation, see `API_INTEGRATION_GUIDE.md`
For backend API details, see `Backend/API_DOCS_REVIEWS_TRANSACTIONS.md` and `Backend/API_DOCS_PROFILE.md`

## Production Deployment

Before deploying to production:
1. Set `NODE_ENV=production`
2. Update CORS origins
3. Use production MongoDB instance
4. Enable Razorpay live mode
5. Set up proper SSL certificates
6. Configure CDN for static assets
7. Set up backup strategies
8. Enable monitoring and logging
