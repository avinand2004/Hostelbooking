import { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Eye, Clock, FileText, User, Mail, Calendar } from 'lucide-react'
import Layout from '../../components/Layout'
import { documentService } from '../../api/services/documentService'

const VerificationManagement = () => {
  const [activeTab, setActiveTab] = useState('pending')
  const [pendingUsers, setPendingUsers] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [actionType, setActionType] = useState(null)
  const [notes, setNotes] = useState('')
  const [processing, setProcessing] = useState(false)
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = async () => {
    try {
      setLoading(true)
      if (activeTab === 'pending') {
        const data = await documentService.getPendingVerifications()
        setPendingUsers(data)
      } else {
        const data = await documentService.getAllVerifications()
        setAllUsers(data)
      }
    } catch (error) {
      console.error('Error fetching verifications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = (user) => {
    setSelectedUser(user)
    setShowModal(true)
    setActionType(null)
    setNotes('')
  }

  const handleApprove = async () => {
    try {
      setProcessing(true)
      await documentService.approveVerification(selectedUser._id, notes)
      setShowModal(false)
      fetchData()
    } catch (error) {
      console.error('Error approving verification:', error)
      alert('Failed to approve verification')
    } finally {
      setProcessing(false)
    }
  }

  const handleReject = async () => {
    if (!notes.trim()) {
      alert('Please provide a reason for rejection')
      return
    }
    try {
      setProcessing(true)
      await documentService.rejectVerification(selectedUser._id, notes)
      setShowModal(false)
      fetchData()
    } catch (error) {
      console.error('Error rejecting verification:', error)
      alert('Failed to reject verification')
    } finally {
      setProcessing(false)
    }
  }

  const users = activeTab === 'pending' ? pendingUsers : allUsers

  const filteredUsers = users.filter(user => {
    if (filterStatus === 'all') return true
    return user.verificationStatus === filterStatus
  })

  const stats = {
    pending: pendingUsers.length,
    approved: allUsers.filter(u => u.verificationStatus === 'approved').length,
    rejected: allUsers.filter(u => u.verificationStatus === 'rejected').length,
    total: allUsers.length + pendingUsers.length
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Verification</h1>
          <p className="text-gray-600">Review and approve user document submissions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100">Total Submissions</span>
              <FileText className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.total}</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-yellow-100">Pending Review</span>
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.pending}</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100">Approved</span>
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.approved}</div>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-red-100">Rejected</span>
              <XCircle className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.rejected}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => {
                  setActiveTab('pending')
                  setFilterStatus('all')
                }}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'pending'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Pending Review ({pendingUsers.length})
                </div>
              </button>
              <button
                onClick={() => {
                  setActiveTab('all')
                  setFilterStatus('all')
                }}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'all'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  All Verifications ({allUsers.length})
                </div>
              </button>
            </nav>
          </div>
        </div>

        {/* Status Filters for All Tab */}
        {activeTab === 'all' && (
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Filter by status:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterStatus('submitted')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === 'submitted'
                      ? 'bg-yellow-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Submitted
                </button>
                <button
                  onClick={() => setFilterStatus('approved')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === 'approved'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Approved
                </button>
                <button
                  onClick={() => setFilterStatus('rejected')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === 'rejected'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Rejected
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Users List */}
        {loading ? (
          <div className="bg-white rounded-lg shadow text-center py-12">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading verifications...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Verifications Found</h3>
            <p className="text-gray-500">
              {activeTab === 'pending' 
                ? 'No pending verifications at the moment' 
                : 'Try adjusting your filters'}
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredUsers.map((user) => (
              <div key={user._id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.role === 'student' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {user.role}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.verificationStatus === 'submitted' ? 'bg-yellow-100 text-yellow-700' :
                          user.verificationStatus === 'approved' ? 'bg-green-100 text-green-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {user.verificationStatus}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          {user.email}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(user.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      {user.verificationNotes && (
                        <div className="mt-2 text-sm text-gray-600 bg-gray-50 p-2 rounded">
                          <strong>Notes:</strong> {user.verificationNotes}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleViewDetails(user)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Documents
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Document View Modal */}
        {showModal && selectedUser && (
          <DocumentViewModal
            user={selectedUser}
            onClose={() => setShowModal(false)}
            onApprove={handleApprove}
            onReject={handleReject}
            actionType={actionType}
            setActionType={setActionType}
            notes={notes}
            setNotes={setNotes}
            processing={processing}
          />
        )}
      </div>
    </Layout>
  )
}

// Document View Modal Component
const DocumentViewModal = ({ user, onClose, onApprove, onReject, actionType, setActionType, notes, setNotes, processing }) => {
  const docs = user.documents || {}

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">{user.name}'s Documents</h2>
              <p className="text-blue-100">{user.email} • {user.role}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Documents */}
        <div className="p-6">
          {/* Document Summary */}
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Required Documents for {user.role}:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              {user.role === 'student' ? (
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

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {user.role === 'student' && (
              <>
                {docs.studentId ? (
                  <DocumentCard title="Student ID" doc={docs.studentId} />
                ) : (
                  <MissingDocumentCard title="Student ID" />
                )}
                {docs.bonafide ? (
                  <DocumentCard title="Bonafide Certificate" doc={docs.bonafide} />
                ) : (
                  <MissingDocumentCard title="Bonafide Certificate" />
                )}
              </>
            )}
            {docs.govtId ? (
              <DocumentCard title="Government ID" doc={docs.govtId} />
            ) : (
              <MissingDocumentCard title="Government ID" />
            )}
            {user.role === 'owner' && (
              docs.propertyProof ? (
                <DocumentCard title="Property Proof" doc={docs.propertyProof} />
              ) : (
                <MissingDocumentCard title="Property Proof" />
              )
            )}
          </div>

          {/* Action Buttons */}
          {user.verificationStatus === 'submitted' && !actionType && (
            <div className="flex gap-3">
              <button
                onClick={() => setActionType('approve')}
                className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Approve
              </button>
              <button
                onClick={() => setActionType('reject')}
                className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <XCircle className="w-5 h-5" />
                Reject
              </button>
            </div>
          )}

          {/* Approval Form */}
          {actionType === 'approve' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-900 mb-3">Approve Verification</h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add approval notes (optional)"
                className="w-full border border-green-300 rounded-lg p-3 mb-3"
                rows="3"
              />
              <div className="flex gap-2">
                <button
                  onClick={onApprove}
                  disabled={processing}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {processing ? 'Processing...' : 'Confirm Approval'}
                </button>
                <button
                  onClick={() => setActionType(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Rejection Form */}
          {actionType === 'reject' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-semibold text-red-900 mb-3">Reject Verification</h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Reason for rejection (required)"
                className="w-full border border-red-300 rounded-lg p-3 mb-3"
                rows="3"
                required
              />
              <div className="flex gap-2">
                <button
                  onClick={onReject}
                  disabled={processing || !notes.trim()}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  {processing ? 'Processing...' : 'Confirm Rejection'}
                </button>
                <button
                  onClick={() => setActionType(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Document Card Component
const DocumentCard = ({ title, doc }) => {
  const isPdf = doc.url?.endsWith('.pdf')

  return (
    <div className="border border-green-200 bg-green-50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <CheckCircle className="w-5 h-5 text-green-600" />
      </div>
      <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
        {isPdf ? (
          <div className="h-48 flex items-center justify-center">
            <FileText className="w-16 h-16 text-gray-400" />
          </div>
        ) : (
          <img src={doc.url} alt={title} className="w-full h-48 object-cover" />
        )}
      </div>
      <a
        href={doc.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 text-sm text-blue-600 hover:underline block"
      >
        View Full Document →
      </a>
      {doc.uploadedAt && (
        <p className="text-xs text-gray-500 mt-1">
          Uploaded: {new Date(doc.uploadedAt).toLocaleString()}
        </p>
      )}
    </div>
  )
}

// Missing Document Card Component
const MissingDocumentCard = ({ title }) => {
  return (
    <div className="border border-red-200 bg-red-50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <XCircle className="w-5 h-5 text-red-600" />
      </div>
      <div className="bg-white rounded-lg overflow-hidden border border-gray-200 h-48 flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500">Document not uploaded</p>
        </div>
      </div>
      <p className="mt-2 text-sm text-red-600">
        ⚠️ Missing required document
      </p>
    </div>
  )
}

export default VerificationManagement
