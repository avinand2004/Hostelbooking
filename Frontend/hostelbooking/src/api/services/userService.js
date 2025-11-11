import api from '../axios'

export const userService = {
  // Get all users (Admin only)
  getAllUsers: async () => {
    const { data } = await api.get('/users')
    return data
  },

  // Get user by ID (Admin only)
  getUserById: async (userId) => {
    const { data } = await api.get(`/users/${userId}`)
    return data
  },

  // Update user (Admin only)
  updateUser: async (userId, userData) => {
    const { data } = await api.put(`/users/${userId}`, userData)
    return data
  },

  // Delete user (Admin only)
  deleteUser: async (userId) => {
    const { data } = await api.delete(`/users/${userId}`)
    return data
  },

  // Update user profile image
  updateProfileImage: async (imageData) => {
    const { data } = await api.put('/users/profile/image', imageData)
    return data
  },

  // Change password
  changePassword: async (passwordData) => {
    const { data } = await api.put('/users/profile/password', passwordData)
    return data
  }
}
