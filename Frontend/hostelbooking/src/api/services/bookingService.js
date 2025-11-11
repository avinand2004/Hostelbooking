import api from '../axios'

export const bookingService = {
  createBooking: async (bookingData) => {
    const { data } = await api.post('/bookings', bookingData)
    return data
  },

  getMyBookings: async () => {
    const { data } = await api.get('/bookings/my-bookings')
    return data
  },

  getOwnerBookings: async () => {
    const { data } = await api.get('/bookings/owner/bookings')
    return data
  },

  getAllBookings: async () => {
    const { data } = await api.get('/bookings')
    return data
  },

  getBookingById: async (id) => {
    const { data } = await api.get(`/bookings/${id}`)
    return data
  },

  updateBookingStatus: async ({ id, status, rejectionReason }) => {
    const { data } = await api.put(`/bookings/${id}/status`, {
      status,
      rejectionReason,
    })
    return data
  },

  cancelBooking: async (id) => {
    const { data } = await api.put(`/bookings/${id}/cancel`)
    return data
  },

  getBookingStats: async () => {
    const { data } = await api.get('/bookings/stats')
    return data
  },
}
