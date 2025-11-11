# API Integration Guide

This guide provides a complete overview of the API integration between the frontend and backend of the Hostel Booking Application.

## Table of Contents
- [Setup](#setup)
- [API Services](#api-services)
- [Custom Hooks](#custom-hooks)
- [Authentication](#authentication)
- [Available Endpoints](#available-endpoints)

## Setup

### Backend Setup
1. Navigate to the Backend directory
2. Install dependencies: `npm install`
3. Configure environment variables in `.env`
4. Start the server: `npm run dev`

### Frontend Setup
1. Navigate to Client/hostelapp directory
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## API Services

All API services are located in `Client/hostelapp/src/api/services/`

### Available Services:
- `authService.js` - Authentication and user profile
- `userService.js` - User management (Admin)
- `hostelService.js` - Hostel CRUD operations
- `bookingService.js` - Booking management
- `reviewService.js` - Review system
- `transactionService.js` - Payment transactions
- `paymentService.js` - Razorpay integration
- `uploadService.js` - File uploads (Cloudinary)

## Custom Hooks

Custom hooks are located in `Client/hostelapp/src/hooks/`

### useUsers Hook
```javascript
import { useUsers } from '../hooks/useUsers'

const { 
  users, 
  loading, 
  error, 
  fetchUsers, 
  getUserById, 
  updateUser, 
  deleteUser,
  updateProfileImage,
  changePassword 
} = useUsers()
```

### useReviews Hook
```javascript
import { useReviews } from '../hooks/useReviews'

const { 
  reviews, 
  loading, 
  createReview, 
  fetchHostelReviews, 
  fetchMyReviews, 
  deleteReview 
} = useReviews()
```

### useTransactions Hook
```javascript
import { useTransactions } from '../hooks/useTransactions'

const { 
  transactions, 
  loading, 
  fetchTransactions, 
  createTransaction, 
  verifyTransaction 
} = useTransactions()
```

## Authentication

### Login Flow
1. User submits credentials via LoginPage
2. authService.login() sends POST request to `/api/users/login`
3. Backend returns JWT token and user info
4. Token stored in Redux store and localStorage
5. Token automatically included in subsequent requests via axios interceptor

### Protected Routes
All protected routes use the `ProtectedRoute` component which checks:
- User authentication status
- User role permissions

## Available Endpoints

### User Endpoints
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)
- `POST /api/users/profile/image` - Upload profile image (Protected)
- `DELETE /api/users/profile/image` - Delete profile image (Protected)
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID (Admin)
- `PUT /api/users/:id` - Update user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

### Hostel Endpoints
- `GET /api/hostels` - Get all hostels
- `GET /api/hostels/:id` - Get hostel by ID
- `POST /api/hostels` - Create hostel (Owner)
- `PUT /api/hostels/:id` - Update hostel (Owner)
- `DELETE /api/hostels/:id` - Delete hostel (Owner/Admin)
- `GET /api/hostels/owner/my-hostels` - Get owner's hostels (Owner)

### Booking Endpoints
- `GET /api/bookings` - Get all bookings (Admin)
- `GET /api/bookings/my-bookings` - Get user's bookings (Student)
- `GET /api/bookings/owner/bookings` - Get owner's bookings (Owner)
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create booking (Student)
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Review Endpoints
- `GET /api/reviews` - Get all reviews (Admin)
- `GET /api/reviews/hostel/:hostelId` - Get hostel reviews
- `GET /api/reviews/my-reviews` - Get user's reviews (Student)
- `POST /api/reviews` - Create review (Student)
- `DELETE /api/reviews/:id` - Delete review

### Transaction Endpoints
- `GET /api/transactions` - Get all transactions (Admin/Owner)
- `GET /api/transactions/my-transactions` - Get user's transactions
- `GET /api/transactions/:id` - Get transaction by ID
- `GET /api/transactions/booking/:bookingId` - Get booking transactions
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id/verify` - Verify transaction

### Payment Endpoints
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment

### Upload Endpoints
- `POST /api/upload` - Upload file to Cloudinary

## Error Handling

All API calls include error handling:
```javascript
try {
  const data = await service.someMethod()
  // Handle success
} catch (error) {
  const message = error.response?.data?.message || 'Operation failed'
  console.error(message, error)
  // Handle error
}
```

## Next Steps

1. Ensure backend server is running on port 5000
2. Ensure frontend is running on port 5173
3. Test authentication flow
4. Test CRUD operations for each entity
5. Verify file uploads work with Cloudinary
6. Test payment integration with Razorpay

## Notes

- All protected routes require JWT token in Authorization header
- File uploads use multipart/form-data
- Pagination is available on list endpoints
- Search and filter functionality is implemented on frontend
