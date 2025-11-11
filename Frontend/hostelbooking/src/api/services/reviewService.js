import api from '../axios'

export const reviewService = {
  // Create a new review
  createReview: async (reviewData) => {
    const { data } = await api.post('/reviews', reviewData)
    return data
  },

  // Get reviews for a hostel
  getHostelReviews: async (hostelId) => {
    const { data } = await api.get(`/reviews/hostel/${hostelId}`)
    return data
  },

  // Get user's reviews
  getMyReviews: async () => {
    const { data } = await api.get('/reviews/my-reviews')
    return data
  },

  // Delete a review
  deleteReview: async (reviewId) => {
    const { data } = await api.delete(`/reviews/${reviewId}`)
    return data
  },

  // Get all reviews (Admin)
  getAllReviews: async () => {
    const { data } = await api.get('/reviews')
    return data
  },

  // Reply to a review (Owner)
  replyToReview: async (reviewId, replyText) => {
    const { data } = await api.post(`/reviews/${reviewId}/reply`, { reply: replyText })
    return data
  },

  // Get reviews for owner's hostels
  getOwnerReviews: async () => {
    const { data } = await api.get('/reviews/owner/reviews')
    return data
  }
}
