import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Clock, Upload, CheckCircle, XCircle, FileText, RefreshCw } from 'lucide-react'
import DocumentUploadModal from '../components/DocumentUploadModal'
import { documentService } from '../api/services/documentService'
import { logout, setCredentials } from '../store/slices/authSlice'

const statusConfig = {
  pending: { icon: Upload, color: 'amber', gradient: 'from-amber-500 via-orange-500 to-yellow-500', title: 'Document Upload Required', desc: 'Please upload your documents to continue' },
  submitted: { icon: Clock, color: 'cyan', gradient: 'from-cyan-500 via-blue-500 to-purple-600', title: 'Verification Pending', desc: 'Your documents are under review', animate: 'animate-pulse' },
  approved: { icon: CheckCircle, color: 'green', gradient: 'from-green-500 via-emerald-500 to-teal-500', title: 'Verification Approved!', desc: 'You can now access your dashboard' },
  rejected: { icon: XCircle, color: 'red', gradient: 'from-red-500 via-rose-500 to-pink-600', title: 'Verification Rejected', desc: 'Please review the feedback and resubmit' }
}

const VerificationPendingPage = () => {
  const { userInfo } = useSelector((state) => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [verificationData, setVerificationData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    if (!userInfo) return navigate('/login')
    
    // If already approved in Redux, redirect immediately
    if (userInfo.verificationStatus === 'approved') {
      navigate(userInfo.role === 'student' ? '/student' : userInfo.role === 'owner' ? '/owner' : '/admin', { replace: true })
      return
    }
    
    setVerificationData({ verificationStatus: userInfo.verificationStatus || 'pending', documents: {}, verificationNotes: '' })
    setLoading(false)
    fetchVerificationStatus()
  }, [])

  const fetchVerificationStatus = async () => {
    try {
      setRefreshing(true)
      const data = await documentService.getMyDocuments()
      setVerificationData(data)
      if (data.verificationStatus === 'approved') {
        dispatch(setCredentials({ ...userInfo, verificationStatus: 'approved' }))
        navigate(userInfo.role === 'student' ? '/student' : userInfo.role === 'owner' ? '/owner' : '/admin', { replace: true })
      }
    } catch (error) {
      console.error('Error fetching verification status:', error)
    } finally {
      setRefreshing(false)
    }
  }

  const handleDashboard = () => {
    dispatch(setCredentials({ ...userInfo, verificationStatus: 'approved' }))
    navigate(userInfo.role === 'student' ? '/student' : userInfo.role === 'owner' ? '/owner' : '/admin', { replace: true })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-white/80 text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  const status = verificationData?.verificationStatus || 'pending'
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20">
          <div className={`p-4 text-white relative overflow-hidden bg-gradient-to-r ${config.gradient}`}>
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
            <div className="relative z-10 flex items-center justify-center mb-2">
              <Icon className={`w-10 h-10 ${config.animate || ''}`} />
            </div>
            <h1 className="relative z-10 text-xl font-bold text-center mb-1">{config.title}</h1>
            <p className="relative z-10 text-center text-white/90 text-xs">{config.desc}</p>
          </div>

          <div className="p-4">
            {status === 'pending' && (
              <>
                <div className="text-center mb-3">
                  <h2 className="text-base font-bold text-white mb-1">Welcome, {userInfo?.name}!</h2>
                  <p className="text-white/70 text-xs">Upload required documents</p>
                </div>
                <div className="bg-white/10 border border-white/20 rounded-lg p-2 mb-3">
                  <h3 className="font-bold text-white text-xs mb-1">Required:</h3>
                  <ul className="text-xs text-white/70 space-y-0.5">
                    {userInfo?.role === 'student' ? (
                      <>
                        <li>✓ Student ID Card</li>
                        <li>✓ Bonafide Certificate</li>
                        <li>✓ Government ID</li>
                      </>
                    ) : (
                      <>
                        <li>✓ Government ID</li>
                        <li>✓ Property Proof</li>
                      </>
                    )}
                  </ul>
                </div>
                <button onClick={() => setShowUploadModal(true)} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2 rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all font-bold flex items-center justify-center gap-2 text-sm">
                  <Upload className="w-4 h-4" />Upload Documents
                </button>
              </>
            )}

            {status === 'submitted' && (
              <>
                <div className="text-center mb-3">
                  <h2 className="text-base font-bold text-white mb-1">Documents Submitted!</h2>
                  <p className="text-white/70 text-xs">Review in progress (24-48 hours)</p>
                </div>
                <div className="bg-white/10 border border-white/20 rounded-lg p-2 mb-3">
                  <h3 className="font-bold text-white text-xs mb-1">Next steps:</h3>
                  <ul className="text-xs text-white/70 space-y-0.5">
                    <li>1. Admin reviews documents</li>
                    <li>2. Email notification sent</li>
                    <li>3. Dashboard access granted</li>
                  </ul>
                </div>
                <button onClick={fetchVerificationStatus} disabled={refreshing} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2 rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all font-bold flex items-center justify-center gap-2 disabled:opacity-50 text-sm">
                  <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />{refreshing ? 'Checking...' : 'Check Status'}
                </button>
              </>
            )}

            {status === 'approved' && (
              <>
                <div className="text-center mb-3">
                  <h2 className="text-base font-bold text-white mb-1">Congratulations! 🎉</h2>
                  <p className="text-white/70 text-xs">Account verified successfully</p>
                </div>
                <button onClick={handleDashboard} className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all font-bold text-sm">
                  Go to Dashboard
                </button>
              </>
            )}

            {status === 'rejected' && (
              <>
                <div className="text-center mb-3">
                  <h2 className="text-base font-bold text-white mb-1">Verification Rejected</h2>
                  <p className="text-white/70 text-xs">Review feedback and resubmit</p>
                </div>
                {verificationData?.verificationNotes && (
                  <div className="bg-white/10 border border-white/20 rounded-lg p-2 mb-3">
                    <h3 className="font-bold text-white text-xs mb-1">Feedback:</h3>
                    <p className="text-xs text-white/70">{verificationData.verificationNotes}</p>
                  </div>
                )}
                <button onClick={() => setShowUploadModal(true)} className="w-full bg-gradient-to-r from-red-500 to-rose-600 text-white py-2 rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all font-bold flex items-center justify-center gap-2 text-sm">
                  <Upload className="w-4 h-4" />Resubmit Documents
                </button>
              </>
            )}

            <div className="mt-3 pt-3 border-t border-white/20">
              <button onClick={() => { dispatch(logout()); navigate('/login') }} className="w-full text-white/60 hover:text-white py-1.5 text-xs font-medium transition-colors">
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 text-center text-xs text-white/60">
          <p>Need help? <a href="mailto:support@hostel.com" className="text-cyan-400 hover:text-cyan-300">support@hostel.com</a></p>
        </div>
      </div>

      <DocumentUploadModal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} onSuccess={fetchVerificationStatus} />
    </div>
  )
}

export default VerificationPendingPage
