import { useEffect, useState } from 'react'
import { X, Download, CheckCircle, CreditCard } from 'lucide-react'
import { useTransactions } from '../hooks/useTransactions'

const TransactionDetails = ({ isOpen, onClose, transactionId }) => {
  const { transaction, loading, getTransactionById } = useTransactions()

  useEffect(() => {
    if (isOpen && transactionId) {
      getTransactionById(transactionId)
    }
  }, [isOpen, transactionId])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Transaction Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : transaction ? (
          <div className="p-6">
            {/* Status Banner */}
            <div className={`rounded-lg p-4 mb-6 flex items-center gap-3 ${
              transaction.status === 'completed' ? 'bg-green-50 border border-green-200' : 
              transaction.status === 'failed' ? 'bg-red-50 border border-red-200' : 
              'bg-yellow-50 border border-yellow-200'
            }`}>
              {transaction.status === 'completed' && <CheckCircle className="w-6 h-6 text-green-600" />}
              <div>
                <div className="font-semibold text-gray-800">
                  Payment {transaction.status === 'completed' ? 'Successful' : transaction.status}
                </div>
                <div className="text-sm text-gray-600">
                  {formatDate(transaction.createdAt)}
                </div>
              </div>
            </div>

            {/* Amount */}
            <div className="text-center mb-6 pb-6 border-b">
              <div className="text-4xl font-bold text-gray-800 mb-2">
                ₹{transaction.amount.toLocaleString()}
              </div>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(transaction.status)}`}>
                {transaction.status.toUpperCase()}
              </span>
            </div>

            {/* Transaction Info */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Transaction ID</span>
                <span className="font-mono font-semibold text-gray-800">{transaction.transactionId}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Payment Type</span>
                <span className="font-semibold text-gray-800 capitalize">{transaction.paymentType}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method</span>
                <span className="font-semibold text-gray-800 capitalize">{transaction.paymentMethod}</span>
              </div>

              {transaction.razorpayPaymentId && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Razorpay Payment ID</span>
                  <span className="font-mono text-sm text-gray-800">{transaction.razorpayPaymentId}</span>
                </div>
              )}
            </div>

            {/* Hostel Info */}
            {transaction.hostel && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Property Details</h3>
                <div className="text-sm space-y-1">
                  <div className="font-medium text-gray-800">{transaction.hostel.name}</div>
                  <div className="text-gray-600">{transaction.hostel.address}</div>
                  <div className="text-gray-600">{transaction.hostel.city}</div>
                </div>
              </div>
            )}

            {/* Booking Info */}
            {transaction.booking && (
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Booking Information</h3>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-in</span>
                    <span className="font-medium text-gray-800">
                      {new Date(transaction.booking.checkIn).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-out</span>
                    <span className="font-medium text-gray-800">
                      {new Date(transaction.booking.checkOut).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status</span>
                    <span className="font-medium text-gray-800 capitalize">{transaction.booking.status}</span>
                  </div>
                </div>
              </div>
            )}

            {transaction.description && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-600 text-sm">{transaction.description}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Receipt
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 text-center text-gray-500">
            Transaction not found
          </div>
        )}
      </div>
    </div>
  )
}

export default TransactionDetails
