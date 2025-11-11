import api from '../axios'

export const authService = {
  register: async (userData) => {
    const { data } = await api.post('/users/register', userData)
    return data
  },

  login: async (credentials) => {
    const { data } = await api.post('/users/login', credentials)
    return data
  },

  getProfile: async () => {
    const { data } = await api.get('/users/profile')
    return data
  },

  updateProfile: async (userData) => {
    const { data } = await api.put('/users/profile', userData)
    return data
  },
}
