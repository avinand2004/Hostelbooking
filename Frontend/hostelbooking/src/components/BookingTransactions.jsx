import { useState } from 'react'
import { Receipt, Eye } from 'lucide-react'
import TransactionList from './TransactionList'
import TransactionDetails from './TransactionDetails'

const BookingTransactions = ({ bookingId }) => {
  const [selectedTransactionId, setSelectedTransactionId] = useState(null)

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
          <Receipt className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Payment History</h2>
          <p className="text-sm text-gray-600">View all transactions for this booking</p>
        </div>
      </div>

      <TransactionList bookingId={bookingId} />

      <TransactionDetails
        isOpen={!!selectedTransactionId}
        onClose={() => setSelectedTransactionId(null)}
        transactionId={selectedTransactionId}
      />
    </div>
  )
}

export default BookingTransactions
