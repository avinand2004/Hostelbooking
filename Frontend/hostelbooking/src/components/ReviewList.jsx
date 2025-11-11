import { useEffect } from 'react'
import { Star, User, MessageSquare } from 'lucide-react'
import { useReviews } from '../hooks/useReviews'

const ReviewList = ({ hostelId }) => {
  const { reviews, reviewStats, loading, getHostelReviews } = useReviews()

  useEffect(() => {
    if (hostelId) {
      getHostelReviews(hostelId)
    }
  }, [hostelId])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Review Stats */}
      {reviewStats && reviewStats.totalReviews > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-800">{reviewStats.avgRating}</div>
              <div className="flex justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(reviewStats.avgRating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {reviewStats.totalReviews} {reviewStats.totalReviews === 1 ? 'review' : 'reviews'}
              </div>
            </div>

            {reviewStats.avgCleanliness > 0 && (
              <div className="flex-1 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-gray-600">Cleanliness</div>
                  <div className="font-semibold text-gray-800">{reviewStats.avgCleanliness}/5</div>
                </div>
                <div>
                  <div className="text-gray-600">Facilities</div>
                  <div className="font-semibold text-gray-800">{reviewStats.avgFacilities}/5</div>
                </div>
                <div>
                  <div className="text-gray-600">Location</div>
                  <div className="font-semibold text-gray-800">{reviewStats.avgLocation}/5</div>
                </div>
                <div>
                  <div className="text-gray-600">Value</div>
                  <div className="font-semibold text-gray-800">{reviewStats.avgValueForMoney}/5</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No reviews yet. Be the first to review!</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {review.user?.name ? review.user.name.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-800">{review.user?.name || 'Anonymous'}</h4>
                    <span className="text-xs text-gray-500">{formatDate(review.createdAt)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    {review.isVerified && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                        Verified Stay
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-700 text-sm leading-relaxed">{review.comment}</p>
                  
                  {(review.cleanliness || review.facilities || review.location || review.valueForMoney) && (
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-600">
                      {review.cleanliness > 0 && (
                        <span>Cleanliness: {review.cleanliness}/5</span>
                      )}
                      {review.facilities > 0 && (
                        <span>Facilities: {review.facilities}/5</span>
                      )}
                      {review.location > 0 && (
                        <span>Location: {review.location}/5</span>
                      )}
                      {review.valueForMoney > 0 && (
                        <span>Value: {review.valueForMoney}/5</span>
                      )}
                    </div>
                  )}

                  {/* Owner Reply */}
                  {review.reply && (
                    <div className="mt-3 pt-3 border-t border-gray-100 bg-blue-50 -mx-4 -mb-4 px-4 py-3 rounded-b-lg">
                      <div className="flex items-start gap-2">
                        <MessageSquare className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-xs font-medium text-blue-900 mb-1">
                            Owner's Response
                            {review.repliedAt && (
                              <span className="text-gray-500 font-normal ml-2">
                                {formatDate(review.repliedAt)}
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-gray-700">{review.reply}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ReviewList
