import api from '../axios'

export const documentService = {
  // Upload documents
  uploadDocuments: async (documentData) => {
    const { data } = await api.post('/documents/upload', documentData)
    return data
  },

  // Get my documents
  getMyDocuments: async () => {
    const { data } = await api.get('/documents/my-documents')
    return data
  },

  // Get pending verifications (Admin)
  getPendingVerifications: async () => {
    const { data } = await api.get('/documents/pending')
    return data
  },

  // Get all verifications (Admin)
  getAllVerifications: async () => {
    const { data } = await api.get('/documents/all')
    return data
  },

  // Approve verification (Admin)
  approveVerification: async (userId, notes) => {
    const { data } = await api.put(`/documents/approve/${userId}`, { notes })
    return data
  },

  // Reject verification (Admin)
  rejectVerification: async (userId, notes) => {
    const { data } = await api.put(`/documents/reject/${userId}`, { notes })
    return data
  },

  // Get user verification status (Admin)
  getUserVerificationStatus: async (userId) => {
    const { data } = await api.get(`/documents/status/${userId}`)
    return data
  },

  // Get user documents (Admin) - uses status endpoint
  getUserDocuments: async (userId) => {
    const { data } = await api.get(`/documents/status/${userId}`)
    return data
  }
}
