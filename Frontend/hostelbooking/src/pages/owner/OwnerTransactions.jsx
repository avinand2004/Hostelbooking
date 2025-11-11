import { useState, useEffect } from 'react'
import Layout from '../../components/Layout'
import TransactionList from '../../components/TransactionList'
import TransactionDetails from '../../components/TransactionDetails'
import { CreditCard, TrendingUp, DollarSign, Clock } from 'lucide-react'

const OwnerTransactions = () => {
  const [selectedTransactionId, setSelectedTransactionId] = useState(null)
  const [stats, setStats] = useState({
    totalRevenue: 0,
    pendingPayments: 0,
    completedTransactions: 0,
    thisMonth: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTransactionStats()
  }, [])

  const fetchTransactionStats = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API call
      // const response = await fetch('/api/owner/transaction-stats', {
      //   headers: { 'Authorization': `Bearer ${token}` }
      // })
      // const data = await response.json()
      // setStats(data)
    } catch (error) {
      console.error('Failed to fetch transaction stats:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div>
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Transaction History</h1>
          <p className="text-gray-600">Monitor payments and revenue for your properties</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100">Total Revenue</span>
              <DollarSign className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">₹{stats.totalRevenue.toLocaleString()}</div>
            <div className="text-green-100 text-sm">all time</div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100">This Month</span>
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">₹{stats.thisMonth.toLocaleString()}</div>
            <div className="text-blue-100 text-sm">+12% from last month</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-yellow-100">Pending</span>
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">₹{stats.pendingPayments.toLocaleString()}</div>
            <div className="text-yellow-100 text-sm">awaiting payment</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-100">Completed</span>
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.completedTransactions}</div>
            <div className="text-purple-100 text-sm">transactions</div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Transactions</h2>
          <TransactionList showFilters={true} showExport={true} />
        </div>

        {/* Transaction Details Modal */}
        <TransactionDetails
          isOpen={!!selectedTransactionId}
          onClose={() => setSelectedTransactionId(null)}
          transactionId={selectedTransactionId}
        />
        </div>
      </div>
    </Layout>
  )
}

export default OwnerTransactions
