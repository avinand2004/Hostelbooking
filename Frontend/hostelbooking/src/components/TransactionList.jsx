import { useEffect, useState } from 'react'
import { CreditCard, CheckCircle, XCircle, Clock, ArrowRight, Filter, Download } from 'lucide-react'
import { useTransactions } from '../hooks/useTransactions'

const TransactionList = ({ bookingId = null, showFilters = true, showExport = false }) => {
  const { transactions, loading, getMyTransactions, getTransactionsByBooking } = useTransactions()
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    if (bookingId) {
      getTransactionsByBooking(bookingId)
    } else {
      getMyTransactions()
    }
  }, [bookingId])

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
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

  const getPaymentTypeLabel = (type) => {
    const labels = {
      advance: 'Advance Payment',
      monthly: 'Monthly Payment',
      full: 'Full Payment',
      refund: 'Refund'
    }
    return labels[type] || type
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const filteredTransactions = transactions.filter(transaction => {
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter
    const matchesType = typeFilter === 'all' || transaction.paymentType === typeFilter
    return matchesStatus && matchesType
  })

  const handleExport = () => {
    // Create CSV content
    const headers = ['Date', 'Transaction ID', 'Type', 'Amount', 'Status', 'Method', 'Hostel']
    const rows = filteredTransactions.map(t => [
      formatDate(t.createdAt),
      t.transactionId,
      t.paymentType,
      t.amount,
      t.status,
      t.paymentMethod,
      t.hostel?.name || 'N/A'
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')

    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      {showFilters && (
        <div className="flex flex-wrap items-center gap-3 pb-4 border-b">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All</option>
              <option value="advance">Advance</option>
              <option value="monthly">Monthly</option>
              <option value="full">Full Payment</option>
              <option value="refund">Refund</option>
            </select>
          </div>

          {showExport && filteredTransactions.length > 0 && (
            <button
              onClick={handleExport}
              className="ml-auto flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          )}
        </div>
      )}

      {filteredTransactions.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500">No transactions found</p>
        </div>
      ) : (
        filteredTransactions.map((transaction) => (
          <div
            key={transaction._id}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-gray-800">
                      {getPaymentTypeLabel(transaction.paymentType)}
                    </h4>
                    {getStatusIcon(transaction.status)}
                  </div>

                  {transaction.hostel && (
                    <p className="text-sm text-gray-600 mb-1">
                      {transaction.hostel.name}, {transaction.hostel.city}
                    </p>
                  )}

                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{formatDate(transaction.createdAt)}</span>
                    <span>•</span>
                    <span className="capitalize">{transaction.paymentMethod}</span>
                    {transaction.transactionId && (
                      <>
                        <span>•</span>
                        <span className="font-mono">{transaction.transactionId}</span>
                      </>
                    )}
                  </div>

                  {transaction.description && (
                    <p className="text-sm text-gray-600 mt-2">{transaction.description}</p>
                  )}
                </div>
              </div>

              <div className="text-right ml-4">
                <div className="text-xl font-bold text-gray-800">
                  ₹{transaction.amount.toLocaleString()}
                </div>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(transaction.status)}`}>
                  {transaction.status}
                </span>
              </div>
            </div>

            {transaction.booking && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  View Booking Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default TransactionList
