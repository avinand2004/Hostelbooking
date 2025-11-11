import { X, CreditCard, Calendar, MapPin, User } from 'lucide-react'
import PropTypes from 'prop-types'

const PaymentModal = ({ isOpen, onClose, booking, onConfirm, isLoading }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 py-6">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="relative bg-white rounded-lg shadow-xl max-w-lg w-full z-10">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">Payment Confirmation</h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-500 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Booking Details */}
            <div className="space-y-4 mb-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Hostel Details
                </h4>
                <p className="text-lg font-bold text-gray-900">{booking.hostel?.name}</p>
                <p className="text-sm text-gray-600">{booking.hostel?.address}, {booking.hostel?.city}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                    <Calendar className="w-4 h-4" />
                    Check-in
                  </div>
                  <p className="font-semibold text-gray-900">
                    {new Date(booking.checkIn).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                    <Calendar className="w-4 h-4" />
                    Check-out
                  </div>
                  <p className="font-semibold text-gray-900">
                    {new Date(booking.checkOut).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                  <User className="w-4 h-4" />
                  Duration
                </div>
                <p className="font-semibold text-gray-900">{booking.duration} month{booking.duration > 1 ? 's' : ''}</p>
              </div>

              {/* Payment Summary */}
              <div className="border-t pt-4">
                {booking.paidMonths === 0 ? (
                  <>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
                      <p className="text-sm font-semibold text-yellow-800 mb-2">First Payment Breakdown</p>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Advance Amount</span>
                          <span className="font-semibold text-gray-900">₹{booking.advanceAmount?.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">First Month Rent</span>
                          <span className="font-semibold text-gray-900">₹{booking.monthlyAmount?.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900">Amount to Pay Now</span>
                        <span className="text-2xl font-bold text-blue-600">
                          ₹{((booking.advanceAmount || 0) + (booking.monthlyAmount || 0)).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Remaining: {booking.duration - 1} month{booking.duration - 1 > 1 ? 's' : ''} × ₹{booking.monthlyAmount?.toLocaleString()}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                      <p className="text-sm font-semibold text-blue-800 mb-2">
                        Month {booking.paidMonths + 1} of {booking.duration}
                      </p>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Monthly Rent</span>
                        <span className="font-semibold text-gray-900">₹{booking.monthlyAmount?.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-900">Amount to Pay Now</span>
                        <span className="text-2xl font-bold text-blue-600">₹{booking.monthlyAmount?.toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Paid: {booking.paidMonths} month{booking.paidMonths > 1 ? 's' : ''} | Remaining: {booking.duration - booking.paidMonths} month{booking.duration - booking.paidMonths > 1 ? 's' : ''}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-1">Secure Payment</p>
                  <p className="text-xs text-gray-600">
                    You will be redirected to Razorpay secure payment gateway to complete your transaction.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Proceed to Pay
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

PaymentModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  booking: PropTypes.object.isRequired,
  onConfirm: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
}

export default PaymentModal
