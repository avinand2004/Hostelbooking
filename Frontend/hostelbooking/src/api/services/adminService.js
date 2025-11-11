import api from '../axios'

export const adminService = {
  // Get dashboard stats
  getDashboardStats: async () => {
    const { data } = await api.get('/admin/stats')
    return data
  },

  // Get all hostels with owner info
  getAllHostels: async () => {
    const { data } = await api.get('/hostels')
    return data
  },

  // Get all bookings
  getAllBookings: async () => {
    const { data } = await api.get('/bookings')
    return data
  },

  // Get booking stats
  getBookingStats: async () => {
    const { data } = await api.get('/bookings/stats')
    return data
  },

  // Update hostel status
  updateHostelStatus: async (hostelId, isActive) => {
    const { data } = await api.put(`/hostels/${hostelId}/status`, { isActive })
    return data
  },

  // Delete hostel
  deleteHostel: async (hostelId) => {
    const { data } = await api.delete(`/hostels/${hostelId}`)
    return data
  }
}
