import { Link } from 'react-router-dom'
import { useOwnerBookings, useUpdateBookingStatus } from '../../hooks/useBookings'
import Layout from '../../components/Layout'

const OwnerBookings = () => {
  const { data: bookings, isLoading } = useOwnerBookings()
  const updateStatus = useUpdateBookingStatus()

  const handleStatusUpdate = (id, status) => {
    const rejectionReason = status === 'rejected' ? prompt('Reason for rejection:') : undefined
    if (status === 'rejected' && !rejectionReason) return
    
    updateStatus.mutate({ id, status, rejectionReason })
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
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Booking Requests</h2>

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
                        Student: {booking.student?.name} ({booking.student?.email})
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
                      {booking.notes && (
                        <p className="text-sm text-gray-600 mt-2">
                          <span className="font-medium">Notes:</span> {booking.notes}
                        </p>
                      )}
                    </div>
                    <div className="ml-4 flex flex-col items-end space-y-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                      {booking.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleStatusUpdate(booking._id, 'confirmed')}
                            disabled={updateStatus.isPending}
                            className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 disabled:opacity-50"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(booking._id, 'rejected')}
                            disabled={updateStatus.isPending}
                            className="px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 disabled:opacity-50"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-500">No booking requests yet.</p>
            </div>
          )}
    </Layout>
  )
}

export default OwnerBookings
