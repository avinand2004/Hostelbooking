import api from '../axios'

export const hostelService = {
  getHostels: async (params) => {
    const { data } = await api.get('/hostels', { params })
    return data
  },

  getHostelById: async (id) => {
    const { data } = await api.get(`/hostels/${id}`)
    return data
  },

  getCities: async () => {
    const { data } = await api.get('/hostels/cities')
    return data
  },

  createHostel: async (hostelData) => {
    const { data } = await api.post('/hostels', hostelData)
    return data
  },

  updateHostel: async ({ id, hostelData }) => {
    const { data } = await api.put(`/hostels/${id}`, hostelData)
    return data
  },

  deleteHostel: async (id) => {
    const { data } = await api.delete(`/hostels/${id}`)
    return data
  },

  getMyHostels: async () => {
    const { data } = await api.get('/hostels/owner/my-hostels')
    return data
  },
}
