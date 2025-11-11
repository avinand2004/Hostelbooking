import { useState, useEffect } from 'react'
import { Search, User, CheckCircle, XCircle, Eye, Trash2, Mail, Phone, Shield, X, FileText } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Layout from '../../components/Layout'
import { useUsers } from '../../hooks/useUsers'
import { documentService } from '../../api/services/documentService'

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const { users, loading, fetchUsers, deleteUser } = useUsers()
  const [processing, setProcessing] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [userDocuments, setUserDocuments] = useState(null)
  const [loadingDocs, setLoadingDocs] = useState(false)
  const [imageModal, setImageModal] = useState(null)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Delete this user?')) await deleteUser(userId)
  }

  const handleApprove = async (userId) => {
    if (window.confirm('Approve verification?')) {
      try {
        setProcessing(userId)
        await documentService.approveVerification(userId, 'Approved')
        await fetchUsers()
      } catch (error) {
        alert('Failed to approve')
      } finally {
        setProcessing(null)
      }
    }
  }

  const handleReject = async (userId) => {
    const reason = prompt('Rejection reason:')
    if (reason) {
      try {
        setProcessing(userId)
        await documentService.rejectVerification(userId, reason)
        await fetchUsers()
      } catch (error) {
        alert('Failed to reject')
      } finally {
        setProcessing(null)
      }
    }
  }

  const handleViewDocuments = async (user) => {
    setSelectedUser(user)
    setLoadingDocs(true)
    try {
      const docs = await documentService.getUserDocuments(user._id)
      setUserDocuments(docs)
    } catch (error) {
      console.error('Failed to load documents:', error)
      alert('Failed to load documents: ' + (error.response?.data?.message || error.message))
      setUserDocuments(null)
      setSelectedUser(null)
    } finally {
      setLoadingDocs(false)
    }
  }

  const closeDocumentsModal = () => {
    setSelectedUser(null)
    setUserDocuments(null)
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = !searchTerm || user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || user.role === filterRole
    const matchesStatus = filterStatus === 'all' || user.verificationStatus === filterStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  const stats = {
    total: users.length,
    students: users.filter(u => u.role === 'student').length,
    owners: users.filter(u => u.role === 'owner').length,
    pending: users.filter(u => u.verificationStatus === 'submitted').length
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-1">User Management</h1>
          <p className="text-sm text-gray-600">Manage all platform users</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl p-3 sm:p-4 text-white">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-white/80">Total</span>
              <User className="w-4 h-4" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{stats.total}</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-3 sm:p-4 text-white">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-white/80">Students</span>
              <User className="w-4 h-4" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{stats.students}</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-3 sm:p-4 text-white">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-white/80">Owners</span>
              <User className="w-4 h-4" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{stats.owners}</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-3 sm:p-4 text-white">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-white/80">Pending</span>
              <Eye className="w-4 h-4" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{stats.pending}</div>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-3 sm:p-4 mb-4">
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
            <div className="flex flex-wrap gap-2">
              {['all', 'student', 'owner'].map(role => (
                <button key={role} onClick={() => setFilterRole(role)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${filterRole === role ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  {role === 'all' ? 'All' : role.charAt(0).toUpperCase() + role.slice(1) + 's'}
                </button>
              ))}
              <div className="w-px bg-gray-300"></div>
              {['all', 'submitted', 'approved'].map(status => (
                <button key={status} onClick={() => setFilterStatus(status)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${filterStatus === status ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-12">
              <User className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-gray-700 mb-1">No Users Found</h3>
              <p className="text-sm text-gray-500">Adjust your filters</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">User</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase hidden md:table-cell">Contact</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredUsers.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => handleViewDocuments(user)} className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 hover:scale-110 transition-transform" title="View documents">
                            {user.name.charAt(0).toUpperCase()}
                          </button>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-gray-900 truncate">{user.name}</div>
                            <div className="text-xs text-gray-500 truncate md:hidden">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5 text-xs text-gray-600">
                            <Mail className="w-3 h-3" />
                            <span className="truncate">{user.email}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-600">
                            <Phone className="w-3 h-3" />
                            <span>{user.phone}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                          user.role === 'student' ? 'bg-blue-100 text-blue-700' :
                          user.role === 'owner' ? 'bg-green-100 text-green-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {user.role === 'admin' && <Shield className="w-3 h-3" />}
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                          user.verificationStatus === 'approved' ? 'bg-green-100 text-green-700' :
                          user.verificationStatus === 'submitted' ? 'bg-yellow-100 text-yellow-700' :
                          user.verificationStatus === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {user.verificationStatus || 'pending'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          {user.verificationStatus === 'submitted' && (
                            <>
                              <button onClick={() => handleApprove(user._id)} disabled={processing === user._id} className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50" title="Approve">
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleReject(user._id)} disabled={processing === user._id} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50" title="Reject">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          <button onClick={() => handleDeleteUser(user._id)} className="p-1.5 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Documents Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-3 sm:p-4 overflow-y-auto lg:overflow-hidden">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl sm:rounded-2xl max-w-2xl w-full my-auto border border-white/20 shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 p-3 sm:p-4 rounded-t-xl sm:rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-bold">
                      {selectedUser.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-black text-white">{selectedUser.name}</h2>
                      <p className="text-white/80 text-xs">{selectedUser.email}</p>
                    </div>
                  </div>
                  <button onClick={closeDocumentsModal} className="text-white hover:bg-white/20 rounded-lg p-1.5 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4">
                {loadingDocs ? (
                  <div className="flex justify-center py-8">
                    <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : userDocuments ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                        <span className="text-white/60">Role:</span>
                        <span className="ml-2 text-white font-semibold">{selectedUser.role}</span>
                      </div>
                      <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                        <span className="text-white/60">Status:</span>
                        <span className={`ml-2 font-semibold ${
                          userDocuments.verificationStatus === 'approved' ? 'text-green-400' :
                          userDocuments.verificationStatus === 'submitted' ? 'text-yellow-400' :
                          userDocuments.verificationStatus === 'rejected' ? 'text-red-400' :
                          'text-gray-400'
                        }`}>{userDocuments.verificationStatus || 'pending'}</span>
                      </div>
                    </div>

                    {userDocuments.verificationNotes && (
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-2">
                        <p className="text-xs text-blue-300"><span className="font-semibold">Notes:</span> {userDocuments.verificationNotes}</p>
                      </div>
                    )}

                    <div className="space-y-2">
                      <h3 className="text-sm font-bold text-white">Documents:</h3>
                      {userDocuments.documents && Object.keys(userDocuments.documents).length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {Object.entries(userDocuments.documents).map(([key, doc]) => {
                            // Check if it's an image (Cloudinary URLs or file extensions)
                            const isImage = doc.url && (
                              doc.url.includes('cloudinary.com') || 
                              doc.url.includes('/image/') ||
                              doc.url.match(/\.(jpg|jpeg|png|gif|webp)(\?|$)/i)
                            )
                            const isPdf = doc.url && (doc.url.includes('.pdf') || doc.url.includes('application/pdf'))
                            return (
                              <button key={key} onClick={() => isImage ? setImageModal(doc.url) : window.open(doc.url, '_blank')} className="group bg-white/5 border border-white/10 rounded-lg p-2 hover:border-cyan-400/50 transition-all text-left">
                                <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center flex-shrink-0 ${
                                  isImage ? 'from-green-500 to-emerald-600' : 'from-red-500 to-rose-600'
                                }`}>
                                  <FileText className="w-4 h-4 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-semibold text-white truncate capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                                  <p className="text-xs text-white/50">Click to view</p>
                                </div>
                                <Eye className="w-4 h-4 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                            </button>
                          )
                          })}
                        </div>
                      ) : (
                        <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                          <FileText className="w-8 h-8 text-white/40 mx-auto mb-2" />
                          <p className="text-xs text-white/60">No documents uploaded</p>
                        </div>
                      )}
                    </div>

                    {userDocuments.verificationStatus === 'submitted' && (
                      <div className="flex gap-2 pt-2">
                        <button onClick={() => { handleApprove(selectedUser._id); closeDocumentsModal() }} className="flex-1 px-3 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-colors text-xs font-semibold flex items-center justify-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5" />Approve
                        </button>
                        <button onClick={() => { handleReject(selectedUser._id); closeDocumentsModal() }} className="flex-1 px-3 py-2 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-lg hover:from-red-600 hover:to-rose-700 transition-colors text-xs font-semibold flex items-center justify-center gap-1.5">
                          <XCircle className="w-3.5 h-3.5" />Reject
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-white/40 mx-auto mb-2" />
                    <p className="text-sm text-white/60">Failed to load documents</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Image Modal */}
      <AnimatePresence>
        {imageModal && (
          <div className="fixed inset-0 flex items-center justify-center z-[60] p-4" onClick={() => setImageModal(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setImageModal(null)} className="absolute -top-12 right-0 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 transition-colors shadow-lg">
                <X className="w-5 h-5" />
              </button>
              <img src={imageModal} alt="Document" className="w-full h-auto max-h-[90vh] object-contain" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  )
}

export default AdminUsers
