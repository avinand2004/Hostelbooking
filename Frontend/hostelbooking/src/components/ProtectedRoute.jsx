import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import PropTypes from 'prop-types'

const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuthenticated, userInfo } = useSelector((state) => state.auth)
  const location = useLocation()

  // Check if user is authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Check if user has the required role
  if (allowedRoles && !allowedRoles.includes(userInfo?.role)) {
    return <Navigate to={`/${userInfo?.role}`} replace />
  }

  // Check verification status for non-admin users
  // Skip verification check if already on verification page or if approved
  if (
    userInfo?.role !== 'admin' && 
    userInfo?.verificationStatus !== 'approved' &&
    location.pathname !== '/verification-pending'
  ) {
    return <Navigate to="/verification-pending" replace />
  }

  // If approved user is on verification page, redirect to dashboard
  if (
    userInfo?.verificationStatus === 'approved' &&
    location.pathname === '/verification-pending'
  ) {
    return <Navigate to={`/${userInfo.role}`} replace />
  }

  return <Outlet />
}

ProtectedRoute.propTypes = {
  allowedRoles: PropTypes.arrayOf(PropTypes.string),
}

export default ProtectedRoute
