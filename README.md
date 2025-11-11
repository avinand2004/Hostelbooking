# HostelFinder - Complete Hostel Booking Application

A full-featured MERN web application built with React, Node.js, Express, MongoDB, and JWT authentication for hostel booking and management.

## Features

### For Students
- 🔍 Search and filter hostels by city, gender type, and price range
- 🏘️ View detailed hostel information with image gallery and amenities
- 📅 Make bookings with custom check-in dates and stay duration
- 💳 Track booking status and payment details
- 👤 Manage personal profile and account settings

### For Hostel Owners
- 🧾 Create and manage hostel listings
- 🖼️ Upload multiple hostel images
- 🧺 Add facilities, pricing, and house rules
- 🛏️ Manage room availability and occupancy
- ✅ Accept or reject booking requests
- 📖 View and track bookings for their hostels

### For Admins
- 📊 Access comprehensive admin dashboard with key statistics
- 👥 View and manage all users, owners, and students
- 🏘️ Monitor hostels and booking data
- 💰 Track platform revenue and activity metrics
- 🔐 Full control over platform operations

## Technology Stack

- **Frontend**: React, Redux Toolkit, TanStack Query, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **State Management**: Redux Toolkit
- **Data Fetching**: TanStack Query
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js (latest LTS version)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables in `.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hostelfinder
JWT_SECRET=your_jwt_secret_key_here
RAZORPAY_KEY_ID=your_razorpay_key_id_here
RAZORPAY_KEY_SECRET=your_razorpay_key_secret_here
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name_here
CLOUDINARY_API_KEY=your_cloudinary_api_key_here
CLOUDINARY_API_SECRET=your_cloudinary_api_secret_here
```

4. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the Client directory:
```bash
cd Client/hostelapp
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables in `.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id_here
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or next available port)

### Database Setup

1. Make sure MongoDB is running on your system
2. The application will automatically create the necessary collections when you start using it



### Razorpay Setup

1. Create a Razorpay account at https://razorpay.com
2. Get your Key ID and Key Secret from the dashboard
3. Add them to your environment variables:
   - Backend: `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
   - Frontend: `VITE_RAZORPAY_KEY_ID`
4. For testing, use Razorpay's test mode credentials

### Cloudinary Setup

1. Create a Cloudinary account at https://cloudinary.com
2. Get your Cloud Name, API Key, and API Secret from the dashboard
3. Add them to your backend environment variables:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
4. Images will be automatically optimized and stored in Cloudinary

## Project Structure

```
hostel-finder/
├── Backend/                    # Express + MongoDB backend
│   ├── config/                # Database and Cloudinary configuration
│   ├── controllers/           # Route controllers
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Express routes
│   ├── middleware/           # Custom middleware
│   └── index.js             # Server entry point
│
├── Client/hostelapp/          # React frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── store/           # Redux store and slices
│   │   ├── contexts/        # React contexts
│   │   └── lib/            # Utilities and API
│   └── package.json
│
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- All other routes require authentication via JWT token

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Hostels
- `GET /api/hostels` - Get all hostels (with filters)
- `GET /api/hostels/:id` - Get single hostel
- `POST /api/hostels` - Create hostel (Owner/Admin)
- `PUT /api/hostels/:id` - Update hostel (Owner/Admin)
- `DELETE /api/hostels/:id` - Delete hostel (Owner/Admin)
- `GET /api/hostels/owner/my-hostels` - Get owner's hostels
- `GET /api/hostels/cities` - Get all cities

### Bookings
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/owner/bookings` - Get owner's bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id/status` - Update booking status (Owner/Admin)
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `GET /api/bookings/stats` - Get booking statistics (Admin)

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/booking/:id` - Get payment details

### Upload
- `POST /api/upload/single` - Upload single image
- `POST /api/upload/multiple` - Upload multiple images
- `DELETE /api/upload/:publicId` - Delete image

## User Roles

### Student
- Search and book hostels
- View personal bookings
- Manage profile

### Hostel Owner
- Create and manage hostel listings
- Manage booking requests
- View hostel analytics

### Admin
- Full platform access
- User management
- System analytics

## Development

### Running Tests
```bash
# Backend
cd Backend
npm test

# Frontend
cd Client/hostelapp
npm test
```

### Building for Production
```bash
# Frontend
cd Client/hostelapp
npm run build

# Backend
cd Backend
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.