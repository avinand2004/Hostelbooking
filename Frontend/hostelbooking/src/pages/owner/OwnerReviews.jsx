import { useEffect, useState } from 'react'
import { Star, Filter, Search, TrendingUp, TrendingDown, MessageSquare } from 'lucide-react'
import Layout from '../../components/Layout'
import ReviewReplyModal from '../../components/ReviewReplyModal'
import { reviewService } from '../../api/services/reviewService'

const OwnerReviews = () => {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, 5star, 4star, 3star, 2star, 1star
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedReview, setSelectedReview] = useState(null)
  const [replyModalOpen, setReplyModalOpen] = useState(false)

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      setLoading(true)
      const data = await reviewService.getOwnerReviews()
      setReviews(data)
    } catch (error) {
      console.error('Failed to fetch reviews:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReplyClick = (review) => {
    setSelectedReview(review)
    setReplyModalOpen(true)
  }

  const handleReplySubmit = async (reviewId, replyText) => {
    try {
      await reviewService.replyToReview(reviewId, replyText)
      // After successful reply, refresh reviews
      await fetchReviews()
    } catch (error) {
      console.error('Failed to submit reply:', error)
      throw error
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const filteredReviews = reviews.filter(review => {
    const matchesFilter = filter === 'all' || 
      (filter === '5star' && review.rating === 5) ||
      (filter === '4star' && review.rating === 4) ||
      (filter === '3star' && review.rating === 3) ||
      (filter === '2star' && review.rating === 2) ||
      (filter === '1star' && review.rating === 1)
    
    const matchesSearch = searchTerm === '' ||
      review.hostel?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.comment?.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const calculateStats = () => {
    if (reviews.length === 0) return { avgRating: 0, totalReviews: 0, distribution: {} }

    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
    const distribution = {
      5: reviews.filter(r => r.rating === 5).length,
      4: reviews.filter(r => r.rating === 4).length,
      3: reviews.filter(r => r.rating === 3).length,
      2: reviews.filter(r => r.rating === 2).length,
      1: reviews.filter(r => r.rating === 1).length
    }

    return { avgRating: avgRating.toFixed(1), totalReviews: reviews.length, distribution }
  }

  const stats = calculateStats()

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Reviews & Ratings</h1>
          <p className="text-gray-600">Monitor and manage reviews for your properties</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100">Average Rating</span>
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="text-3xl font-bold">{stats.avgRating}</div>
            <div className="text-blue-100 text-sm">out of 5.0</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100">Total Reviews</span>
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.totalReviews}</div>
            <div className="text-green-100 text-sm">all properties</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-yellow-100">5 Star Reviews</span>
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="text-3xl font-bold">{stats.distribution[5] || 0}</div>
            <div className="text-yellow-100 text-sm">
              {stats.totalReviews > 0 ? Math.round((stats.distribution[5] / stats.totalReviews) * 100) : 0}% of total
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-100">Low Ratings</span>
              <TrendingDown className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">
              {(stats.distribution[1] || 0) + (stats.distribution[2] || 0)}
            </div>
            <div className="text-purple-100 text-sm">needs attention</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search reviews, hostels, or users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setFilter(`${rating}star`)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1 ${
                    filter === `${rating}star`
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {rating} <Star className="w-4 h-4 fill-current" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filteredReviews.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <Star className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Reviews Found</h3>
              <p className="text-gray-500">
                {searchTerm || filter !== 'all'
                  ? 'Try adjusting your filters or search term'
                  : 'No reviews yet for your properties'}
              </p>
            </div>
          ) : (
            filteredReviews.map((review) => (
              <div
                key={review._id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {review.user?.name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{review.user?.name || 'Anonymous'}</h4>
                        <p className="text-sm text-gray-500">{review.user?.email}</p>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      {review.hostel?.name}
                    </h3>
                    <p className="text-sm text-gray-500">{review.hostel?.city}</p>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">{formatDate(review.createdAt)}</span>
                    {review.isVerified && (
                      <div className="mt-1">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                          Verified
                        </span>
                      </div>
                    )}
                  </div>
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

                {/* Reply Section */}
                {review.reply ? (
                  <div className="mt-4 pt-4 border-t bg-blue-50 -mx-6 -mb-6 px-6 py-4 rounded-b-lg">
                    <div className="flex items-start gap-2">
                      <MessageSquare className="w-5 h-5 text-blue-600 mt-1" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-blue-900 mb-1">Your Reply</p>
                        <p className="text-sm text-gray-700">{review.reply}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 pt-4 border-t">
                    <button
                      onClick={() => handleReplyClick(review)}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Reply to this review
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Reply Modal */}
        <ReviewReplyModal
          isOpen={replyModalOpen}
          onClose={() => {
            setReplyModalOpen(false)
            setSelectedReview(null)
          }}
          review={selectedReview}
          onSubmit={handleReplySubmit}
        />
      </div>
    </Layout>
  )
}

export default OwnerReviews
