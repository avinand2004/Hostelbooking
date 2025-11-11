import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import LoginPage from './pages/auth/LoginPage'
import RoleSelectionPage from './pages/auth/RoleSelectionPage'
import StudentSignupPage from './pages/auth/StudentSignupPage'
import OwnerSignupPage from './pages/auth/OwnerSignupPage'
import StudentDashboard from './pages/student/StudentDashboard'
import OwnerDashboard from './pages/owner/OwnerDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import HostelList from './pages/student/HostelList'
import HostelDetails from './pages/student/HostelDetails'
import MyBookings from './pages/student/MyBookings'
import MyTransactions from './pages/student/MyTransactions'
import MyReviews from './pages/student/MyReviews'
import ProfilePage from './pages/student/ProfilePage'
import OwnerHostels from './pages/owner/OwnerHostels'
import CreateHostel from './pages/owner/CreateHostel'
import EditHostel from './pages/owner/EditHostel'
import OwnerBookings from './pages/owner/OwnerBookings'
import OwnerReviews from './pages/owner/OwnerReviews'
import OwnerTransactions from './pages/owner/OwnerTransactions'
import AdminReviews from './pages/admin/AdminReviews'
import AdminTransactions from './pages/admin/AdminTransactions'
import AdminUsers from './pages/admin/AdminUsers'
import AdminHostels from './pages/admin/AdminHostels'
import AdminBookings from './pages/admin/AdminBookings'
import AdminProfile from './pages/admin/AdminProfile'
import OwnerProfile from './pages/owner/OwnerProfile'
import HomePage from './pages/HomePage'
import VerificationPendingPage from './pages/VerificationPendingPage'
import VerificationManagement from './pages/admin/VerificationManagement'
import BookingDetailsPage from './pages/student/BookingDetailsPage'
import ProtectedRoute from './components/ProtectedRoute'
import AppLoader from './components/AppLoader'

function App() {
  const { isAuthenticated, userInfo } = useSelector((state) => state.auth)
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Show loader every time home page is loaded or refreshed
    if (location.pathname === '/') {
      setIsLoading(true)
      const timer = setTimeout(() => {
        setIsLoading(false)
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [location.pathname])

  // Show loader only on home page
  if (isLoading && location.pathname === '/') {
    return <AppLoader message="Welcome to Hostel Finder..." />
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to={`/${userInfo?.role}`} />} />
      <Route path="/register" element={!isAuthenticated ? <RoleSelectionPage /> : <Navigate to={`/${userInfo?.role}`} />} />
      <Route path="/register/student" element={!isAuthenticated ? <StudentSignupPage /> : <Navigate to={`/${userInfo?.role}`} />} />
      <Route path="/register/owner" element={!isAuthenticated ? <OwnerSignupPage /> : <Navigate to={`/${userInfo?.role}`} />} />
      
      {/* Verification Route */}
      <Route path="/verification-pending" element={<VerificationPendingPage />} />
      
      {/* Student Routes */}
      <Route path="/student" element={<ProtectedRoute allowedRoles={['student']} />}>
        <Route index element={<StudentDashboard />} />
        <Route path="hostels" element={<HostelList />} />
        <Route path="hostels/:id" element={<HostelDetails />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="bookings/:id" element={<BookingDetailsPage />} />
        <Route path="my-transactions" element={<MyTransactions />} />
        <Route path="my-reviews" element={<MyReviews />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Owner Routes */}
      <Route path="/owner" element={<ProtectedRoute allowedRoles={['owner']} />}>
        <Route index element={<OwnerDashboard />} />
        <Route path="hostels" element={<OwnerHostels />} />
        <Route path="hostels/create" element={<CreateHostel />} />
        <Route path="hostels/edit/:id" element={<EditHostel />} />
        <Route path="bookings" element={<OwnerBookings />} />
        <Route path="reviews" element={<OwnerReviews />} />
        <Route path="transactions" element={<OwnerTransactions />} />
        <Route path="profile" element={<OwnerProfile />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="hostels" element={<AdminHostels />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="transactions" element={<AdminTransactions />} />
        <Route path="verifications" element={<VerificationManagement />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
