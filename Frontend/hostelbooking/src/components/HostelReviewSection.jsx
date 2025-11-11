import { Star } from 'lucide-react'
import ReviewList from './ReviewList'

const HostelReviewSection = ({ hostelId }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
            <Star className="w-6 h-6 text-white fill-current" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Reviews & Ratings</h2>
            <p className="text-sm text-gray-600">See what students are saying</p>
          </div>
        </div>
      </div>

      <ReviewList hostelId={hostelId} />
    </div>
  )
}

export default HostelReviewSection
