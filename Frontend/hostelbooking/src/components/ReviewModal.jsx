import { useState } from 'react'
import { X, Star } from 'lucide-react'
import { useReviews } from '../hooks/useReviews'

const ReviewModal = ({ isOpen, onClose, hostelId, bookingId, hostelName, onSuccess }) => {
  const { createReview, loading } = useReviews()
  const [formData, setFormData] = useState({
    rating: 0,
    comment: '',
    cleanliness: 0,
    facilities: 0,
    location: 0,
    valueForMoney: 0
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.rating === 0) {
      alert('Please provide an overall rating')
      return
    }

    try {
      await createReview({
        hostelId,
        bookingId,
        ...formData
      })
      setFormData({
        rating: 0,
        comment: '',
        cleanliness: 0,
        facilities: 0,
        location: 0,
        valueForMoney: 0
      })
      if (onSuccess) {
        onSuccess()
      } else {
        onClose()
      }
    } catch (error) {
      console.error('Failed to submit review:', error)
      alert('Failed to submit review. Please try again.')
    }
  }

  const StarRating = ({ value, onChange, label }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="focus:outline-none transition-transform hover:scale-110"
          >
            <Star
              className={`w-8 h-8 ${
                star <= value ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Write a Review</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <p className="text-gray-600">Reviewing: <span className="font-semibold">{hostelName}</span></p>
          </div>

          <StarRating
            label="Overall Rating *"
            value={formData.rating}
            onChange={(value) => setFormData({ ...formData, rating: value })}
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Review *
            </label>
            <textarea
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="4"
              placeholder="Share your experience..."
              required
            />
          </div>

          <div className="border-t pt-4 mb-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Detailed Ratings (Optional)</h3>
            
            <StarRating
              label="Cleanliness"
              value={formData.cleanliness}
              onChange={(value) => setFormData({ ...formData, cleanliness: value })}
            />

            <StarRating
              label="Facilities"
              value={formData.facilities}
              onChange={(value) => setFormData({ ...formData, facilities: value })}
            />

            <StarRating
              label="Location"
              value={formData.location}
              onChange={(value) => setFormData({ ...formData, location: value })}
            />

            <StarRating
              label="Value for Money"
              value={formData.valueForMoney}
              onChange={(value) => setFormData({ ...formData, valueForMoney: value })}
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ReviewModal
