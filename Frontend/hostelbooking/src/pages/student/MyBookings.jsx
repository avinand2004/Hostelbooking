import { Link } from 'react-router-dom'
import { useMyBookings, useCancelBooking } from '../../hooks/useBookings'
import { useCreateOrder, useVerifyPayment } from '../../hooks/usePayment'
import { useState } from 'react'
import PaymentModal from '../../components/PaymentModal'
import ConfirmModal from '../../components/ConfirmModal'
import SuccessModal from '../../components/SuccessModal'
import ReviewModal from '../../components/ReviewModal'
import Layout from '../../components/Layout'
import { Star } from 'lucide-react'

const MyBookings = () => {
  const { data: bookings, isLoading } = useMyBookings()
  const cancelBooking = useCancelBooking()
  const createOrder = useCreateOrder()
  const verifyPayment = useVerifyPayment()
  const [processingPayment, setProcessingPayment] = useState(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [bookingToCancel, setBookingToCancel] = useState(null)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [successMessage, setSuccessMessage] = useState({ title: '', message: '' })
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [bookingToReview, setBookingToReview] = useState(null)

  const openCancelModal = (booking) => {
    setBookingToCancel(booking)
    setShowCancelModal(true)
  }

  const handleCancel = () => {
    if (bookingToCancel) {
      cancelBooking.mutate(bookingToCancel._id, {
        onSuccess: () => {
          setShowCancelModal(false)
          setBookingToCancel(null)
        }
      })
    }
  }

  const openPaymentModal = (booking) => {
    setSelectedBooking(booking)
    setShowPaymentModal(true)
  }

  const handlePayment = async () => {
    if (!selectedBooking) return

    try {
      setProcessingPayment(selectedBooking._id)
      
      // Create order
      const orderData = await createOrder.mutateAsync(selectedBooking._id)
      
      // Load Razorpay script if not already loaded
      if (!window.Razorpay) {
        const script = document.createElement('script')
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'
        script.async = true
        document.body.appendChild(script)
        await new Promise((resolve) => {
          script.onload = resolve
        })
      }

      // Close modal before opening Razorpay
      setShowPaymentModal(false)

      // Initialize Razorpay
      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Hostel Finder',
        description: `Booking for ${selectedBooking.hostel?.name}`,
        order_id: orderData.orderId,
        handler: async (response) => {
          try {
            await verifyPayment.mutateAsync({
              bookingId: selectedBooking._id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            })
            setProcessingPayment(null)
            setSuccessMessage({
              title: 'Payment Successful!',
              message: 'Your payment has been processed successfully. Thank you for your booking!'
            })
            setShowSuccessModal(true)
          } catch (error) {
            setProcessingPayment(null)
            setSuccessMessage({
              title: 'Payment Failed',
              message: 'Payment verification failed. Please contact support if amount was deducted.'
            })
            setShowSuccessModal(true)
          }
        },
        prefill: {
          name: selectedBooking.student?.name || '',
          email: selectedBooking.student?.email || '',
          contact: selectedBooking.student?.phone || '',
        },
        theme: {
          color: '#2563eb',
        },
        modal: {
          ondismiss: () => {
            setProcessingPayment(null)
          }
        }
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      alert('Failed to initiate payment. Please try again.')
      setProcessingPayment(null)
      setShowPaymentModal(false)
    }
  }

  const openReviewModal = (booking) => {
    setBookingToReview(booking)
    setShowReviewModal(true)
  }

  const handleReviewSuccess = () => {
    setShowReviewModal(false)
    setBookingToReview(null)
    // Refresh bookings to update hasReview status
    window.location.reload()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'cancelled': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Layout>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">My Bookings</h2>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading bookings...</p>
            </div>
          ) : bookings && bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking._id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {booking.hostel?.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {booking.hostel?.address}, {booking.hostel?.city}
                      </p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Check-in:</span>
                          <span className="ml-2 font-medium">{new Date(booking.checkIn).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Check-out:</span>
                          <span className="ml-2 font-medium">{new Date(booking.checkOut).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Duration:</span>
                          <span className="ml-2 font-medium">{booking.duration} months</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Amount:</span>
                          <span className="ml-2 font-medium">₹{booking.totalAmount}</span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex flex-col items-end space-y-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        booking.paymentStatus === 'paid' 
                          ? 'bg-green-100 text-green-800' 
                          : booking.paymentStatus === 'partial'
                          ? 'bg-blue-100 text-blue-800'
                          : booking.paymentStatus === 'failed'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {booking.paymentStatus === 'partial' 
                          ? `Paid: ${booking.paidMonths}/${booking.duration} months`
                          : `Payment: ${booking.paymentStatus}`
                        }
                      </span>
                      {booking.status === 'confirmed' && booking.paymentStatus !== 'paid' && (
                        <button
                          onClick={() => openPaymentModal(booking)}
                          disabled={processingPayment === booking._id}
                          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 disabled:opacity-50"
                        >
                          {processingPayment === booking._id ? 'Processing...' : 
                           booking.paidMonths === 0 ? 'Pay Advance + 1st Month' : 
                           `Pay Month ${booking.paidMonths + 1}`}
                        </button>
                      )}
                      {booking.status === 'confirmed' && !booking.hasReview && (
                        <button
                          onClick={() => openReviewModal(booking)}
                          className="px-4 py-2 bg-yellow-500 text-white text-sm rounded-md hover:bg-yellow-600 flex items-center gap-2"
                        >
                          <Star className="w-4 h-4" />
                          Add Review
                        </button>
                      )}
                      {booking.status === 'pending' && (
                        <button
                          onClick={() => openCancelModal(booking)}
                          disabled={cancelBooking.isPending}
                          className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-500 mb-4">You haven't made any bookings yet.</p>
              <Link
                to="/student/hostels"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
              >
                Browse Hostels
              </Link>
            </div>
          )}
      {selectedBooking && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => {
            setShowPaymentModal(false)
            setSelectedBooking(null)
          }}
          booking={selectedBooking}
          onConfirm={handlePayment}
          isLoading={processingPayment === selectedBooking._id}
        />
      )}

      <ConfirmModal
        isOpen={showCancelModal}
        onClose={() => {
          setShowCancelModal(false)
          setBookingToCancel(null)
        }}
        onConfirm={handleCancel}
        title="Cancel Booking"
        message={`Are you sure you want to cancel your booking for ${bookingToCancel?.hostel?.name}? This action cannot be undone.`}
        confirmText="Yes, Cancel Booking"
        cancelText="No, Keep Booking"
        isLoading={cancelBooking.isPending}
        variant="danger"
      />

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false)
          window.location.reload()
        }}
        title={successMessage.title}
        message={successMessage.message}
        buttonText="OK"
      />

      {bookingToReview && (
        <ReviewModal
          isOpen={showReviewModal}
          onClose={() => {
            setShowReviewModal(false)
            setBookingToReview(null)
          }}
          hostelId={bookingToReview.hostel?._id}
          bookingId={bookingToReview._id}
          hostelName={bookingToReview.hostel?.name}
          onSuccess={handleReviewSuccess}
        />
      )}
    </Layout>
  )
}

export default MyBookings
