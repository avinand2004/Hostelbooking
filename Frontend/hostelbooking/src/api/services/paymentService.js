import api from '../axios'

export const paymentService = {
  createOrder: async (bookingId) => {
    const { data } = await api.post('/payments/create-order', { bookingId })
    return data
  },

  verifyPayment: async (paymentData) => {
    const { data } = await api.post('/payments/verify', paymentData)
    return data
  },

  getPaymentDetails: async (bookingId) => {
    const { data } = await api.get(`/payments/booking/${bookingId}`)
    return data
  },

  testConnection: async () => {
    const { data } = await api.get('/payments/test-connection')
    return data
  },
}
