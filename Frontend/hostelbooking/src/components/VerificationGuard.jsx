import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const VerificationGuard = ({ children }) => {
  const { userInfo } = useSelector((state) => state.auth)
  const navigate = useNavigate()
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    checkVerification()
  }, [userInfo])

  const checkVerification = () => {
    // Admin doesn't need verification
    if (userInfo?.role === 'admin') {
      setChecking(false)
      return
    }

    // Check verification status from Redux store
    if (userInfo?.verificationStatus !== 'approved') {
      navigate('/verification-pending', { replace: true })
      return
    }

    setChecking(false)
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Checking verification status...</p>
        </div>
      </div>
    )
  }

  return children
}

export default VerificationGuard
