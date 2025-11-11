import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar, User, CreditCard, Star } from 'lucide-react'
import Layout from '../../components/Layout'
import BookingTransactions from '../../components/BookingTransactions'
import ReviewModal from '../../components/ReviewModal'

const BookingDetailsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showReviewModal, setShowReviewModal] = useState(false)

  useEffect(() => {
    // Fetch booking details
    // This is a placeholder - replace with actual API call
    const fetchBooking = async () => {
      try {
        // const data = await bookingService.getBookingById(id)
        // setBooking(data)
        setLoading(false)
      } catch (error) {
        console.error('Failed to fetch booking:', error)
        setLoading(false)
      }
    }

    fetchBooking()
  }, [id])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    )
  }

  if (!booking) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Booking Not Found</h2>
            <button
              onClick={() => navigate('/student/bookings')}
              className="text-blue-600 hover:text-blue-700"
            >
              Back to Bookings
            </button>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <button
          onClick={() => navigate('/student/bookings')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Bookings
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Booking Info Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    {booking.hostel?.name || 'Hostel Name'}
                  </h1>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{booking.hostel?.city || 'City'}</span>
                  </div>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                  {booking.status}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">Check-in</span>
                  </div>
                  <p className="text-gray-800">{formatDate(booking.checkIn)}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">Check-out</span>
                  </div>
                  <p className="text-gray-800">{formatDate(booking.checkOut)}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <User className="w-4 h-4" />
                    <span className="font-semibold">Room Type</span>
                  </div>
                  <p className="text-gray-800 capitalize">{booking.roomType}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <CreditCard className="w-4 h-4" />
                    <span className="font-semibold">Duration</span>
                  </div>
                  <p className="text-gray-800">{booking.duration} months</p>
                </div>
              </div>

              {booking.notes && (
                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-semibold text-gray-800 mb-2">Notes</h3>
                  <p className="text-gray-600">{booking.notes}</p>
                </div>
              )}
            </div>

            {/* Transaction History */}
            <BookingTransactions bookingId={id} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Summary */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Summary</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly Amount</span>
                  <span className="font-semibold text-gray-800">
                    ₹{booking.monthlyAmount?.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Advance Amount</span>
                  <span className="font-semibold text-gray-800">
                    ₹{booking.advanceAmount?.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Paid Months</span>
                  <span className="font-semibold text-gray-800">
                    {booking.paidMonths} / {booking.duration}
                  </span>
                </div>

                <div className="pt-3 border-t">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-800">Total Amount</span>
                    <span className="font-bold text-xl text-gray-800">
                      ₹{booking.totalAmount?.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="pt-3">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                    booking.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    Payment: {booking.paymentStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Review Action */}
            {booking.status === 'confirmed' && (
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl shadow-lg p-6 border border-yellow-200">
                <div className="flex items-center gap-3 mb-4">
                  <Star className="w-8 h-8 text-yellow-500 fill-current" />
                  <div>
                    <h3 className="font-bold text-gray-800">Share Your Experience</h3>
                    <p className="text-sm text-gray-600">Help others make informed decisions</p>
                  </div>
                </div>
                
                <button
                  onClick={() => setShowReviewModal(true)}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all shadow-md"
                >
                  Write a Review
                </button>
              </div>
            )}

            {/* Contact Support */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-bold text-gray-800 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Contact our support team for any queries
              </p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>

        {/* Review Modal */}
        <ReviewModal
          isOpen={showReviewModal}
          onClose={() => setShowReviewModal(false)}
          hostelId={booking.hostel?._id}
          bookingId={booking._id}
          hostelName={booking.hostel?.name}
        />
      </div>
    </Layout>
  )
}

export default BookingDetailsPage
