import api from '../axios'

export const transactionService = {
  // Create a new transaction
  createTransaction: async (transactionData) => {
    const { data } = await api.post('/transactions', transactionData)
    return data
  },

  // Verify transaction
  verifyTransaction: async (transactionId, verificationData) => {
    const { data } = await api.put(`/transactions/${transactionId}/verify`, verificationData)
    return data
  },

  // Get user's transactions
  getMyTransactions: async () => {
    const { data } = await api.get('/transactions/my-transactions')
    return data
  },

  // Get transaction by ID
  getTransactionById: async (transactionId) => {
    const { data } = await api.get(`/transactions/${transactionId}`)
    return data
  },

  // Get transactions by booking
  getTransactionsByBooking: async (bookingId) => {
    const { data } = await api.get(`/transactions/booking/${bookingId}`)
    return data
  },

  // Get all transactions (Admin/Owner)
  getAllTransactions: async (pageNumber = 1) => {
    const { data } = await api.get(`/transactions?pageNumber=${pageNumber}`)
    return data
  }
}
