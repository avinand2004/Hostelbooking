# Hostel Finder Client

React application built with Redux, TanStack Query, Formik, and Yup.

## Tech Stack

- **React 19** - UI library
- **Redux Toolkit** - State management
- **TanStack Query (React Query)** - Server state management
- **Formik** - Form handling
- **Yup** - Form validation
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Project Structure

```
src/
├── api/
│   ├── axios.js                 # Axios instance with interceptors
│   └── services/                # API service functions
│       ├── authService.js
│       ├── hostelService.js
│       ├── bookingService.js
│       ├── paymentService.js
│       └── uploadService.js
├── components/
│   ├── forms/                   # Formik form components
│   │   ├── LoginForm.jsx
│   │   └── RegisterForm.jsx
│   └── ProtectedRoute.jsx       # Route protection
├── hooks/                       # Custom React hooks
│   ├── useAuth.js              # Authentication hooks
│   ├── useHostels.js           # Hostel CRUD hooks
│   ├── useBookings.js          # Booking hooks
│   └── usePayment.js           # Payment hooks
├── pages/
│   ├── auth/                    # Authentication pages
│   ├── student/                 # Student portal pages
│   ├── owner/                   # Owner portal pages
│   └── admin/                   # Admin portal pages
├── store/
│   ├── slices/                  # Redux slices
│   │   ├── authSlice.js
│   │   └── uiSlice.js
│   └── store.js                 # Redux store configuration
├── utils/
│   └── validationSchemas.js     # Yup validation schemas
├── App.jsx                      # Main app component
└── main.jsx                     # App entry point

## Features

### Redux State Management
- **Auth Slice**: User authentication state
- **UI Slice**: UI state (sidebar, theme, notifications)

### TanStack Query
- Server state caching and synchronization
- Automatic refetching
- Optimistic updates
- Query invalidation

### Formik + Yup
- Form state management
- Field-level validation
- Schema-based validation
- Error handling

### API Services
- Centralized API calls
- Axios interceptors for auth
- Error handling
- Request/response transformation

## Available Scripts

```bash
# Development
npm run dev              # Start dev server (port 5173)
npm run dev:student      # Student portal (port 5173)
npm run dev:owner        # Owner portal (port 5174)
npm run dev:admin        # Admin portal (port 5175)

# Build
npm run build            # Production build
npm run build:student    # Build student portal
npm run build:owner      # Build owner portal
npm run build:admin      # Build admin portal

# Other
npm run lint             # Run ESLint
npm run preview          # Preview production build
```

## Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open http://localhost:5173

## User Roles

- **Student**: Browse hostels, make bookings
- **Owner**: Manage hostels, handle booking requests
- **Admin**: View all bookings and statistics

## API Integration

The app connects to the backend API at `http://localhost:5000/api`. Make sure the backend server is running.

## Authentication

- JWT tokens stored in localStorage
- Axios interceptors add auth headers
- Protected routes based on user role
- Automatic redirect on 401 errors
