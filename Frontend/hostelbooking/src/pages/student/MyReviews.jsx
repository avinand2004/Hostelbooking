import { useEffect, useState } from 'react'
import { Star, Trash2 } from 'lucide-react'
import { useReviews } from '../../hooks/useReviews'
import Layout from '../../components/Layout'

const MyReviews = () => {
  const { reviews, loading, getMyReviews, deleteReview } = useReviews()
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    getMyReviews()
  }, [])

  const handleDelete = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review? This action cannot be undone.')) {
      setDeletingId(reviewId)
      try {
        await deleteReview(reviewId)
      } finally {
        setDeletingId(null)
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Reviews</h1>
          <p className="text-gray-600">Manage your hostel reviews</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Reviews Yet</h3>
            <p className="text-gray-500">You haven't written any reviews yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">
                      {review.hostel?.name}
                    </h3>
                    <p className="text-sm text-gray-500">{review.hostel?.city}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(review._id)}
                    disabled={deletingId === review._id}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                    title="Delete review"
                  >
                    {deletingId === review._id ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-600"></div>
                    ) : (
                      <Trash2 className="w-5 h-5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{formatDate(review.createdAt)}</span>
                  {review.isVerified && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      Verified
                    </span>
                  )}
                </div>

                <p className="text-gray-700 mb-4">{review.comment}</p>

                {(review.cleanliness || review.facilities || review.location || review.valueForMoney) && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t">
                    {review.cleanliness > 0 && (
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Cleanliness</div>
                        <div className="text-lg font-semibold text-gray-800">{review.cleanliness}/5</div>
                      </div>
                    )}
                    {review.facilities > 0 && (
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Facilities</div>
                        <div className="text-lg font-semibold text-gray-800">{review.facilities}/5</div>
                      </div>
                    )}
                    {review.location > 0 && (
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Location</div>
                        <div className="text-lg font-semibold text-gray-800">{review.location}/5</div>
                      </div>
                    )}
                    {review.valueForMoney > 0 && (
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Value</div>
                        <div className="text-lg font-semibold text-gray-800">{review.valueForMoney}/5</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}

export default MyReviews
