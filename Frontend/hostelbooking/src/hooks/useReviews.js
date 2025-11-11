import { useState } from 'react'
import { reviewService } from '../api/services/reviewService'

export const useReviews = () => {
  const [loading, setLoading] = useState(false)
  const [reviews, setReviews] = useState([])
  const [reviewStats, setReviewStats] = useState(null)

  const createReview = async (reviewData) => {
    try {
      setLoading(true)
      const data = await reviewService.createReview(reviewData)
      return data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit review'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const getHostelReviews = async (hostelId) => {
    try {
      setLoading(true)
      const data = await reviewService.getHostelReviews(hostelId)
      setReviews(data.reviews || [])
      setReviewStats(data.stats || null)
      return data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch reviews'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const getMyReviews = async () => {
    try {
      setLoading(true)
      const data = await reviewService.getMyReviews()
      setReviews(data)
      return data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch your reviews'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const deleteReview = async (reviewId) => {
    try {
      setLoading(true)
      await reviewService.deleteReview(reviewId)
      setReviews(reviews.filter(review => review._id !== reviewId))
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete review'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    reviews,
    reviewStats,
    createReview,
    getHostelReviews,
    getMyReviews,
    deleteReview
  }
}
