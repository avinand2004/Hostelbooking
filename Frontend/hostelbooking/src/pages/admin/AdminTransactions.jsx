import { useState, useEffect } from 'react'
import Layout from '../../components/Layout'
import TransactionList from '../../components/TransactionList'
import TransactionDetails from '../../components/TransactionDetails'
import { CreditCard, TrendingUp, DollarSign, AlertCircle, Download } from 'lucide-react'
import { transactionService } from '../../api/services/transactionService'

const AdminTransactions = () => {
  const [selectedTransactionId, setSelectedTransactionId] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTransactions()
  }, [])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const data = await transactionService.getAllTransactions()
      setTransactions(data.transactions || [])
    } catch (error) {
      console.error('Failed to fetch transactions:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = () => {
    if (transactions.length === 0) {
      return {
        totalRevenue: 0,
        completedTransactions: 0,
        pendingTransactions: 0,
        failedTransactions: 0
      }
    }

    const completed = transactions.filter(t => t.status === 'completed')
    const pending = transactions.filter(t => t.status === 'pending')
    const failed = transactions.filter(t => t.status === 'failed')

    const totalRevenue = completed.reduce((acc, t) => acc + t.amount, 0)

    return {
      totalRevenue,
      completedTransactions: completed.length,
      pendingTransactions: pending.length,
      failedTransactions: failed.length
    }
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
      <div>
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Transaction Management</h1>
            <p className="text-gray-600">Monitor all payments and transactions across the platform</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100">Total Revenue</span>
              <DollarSign className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">₹{stats.totalRevenue.toLocaleString()}</div>
            <div className="text-green-100 text-sm">completed payments</div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100">Completed</span>
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.completedTransactions}</div>
            <div className="text-blue-100 text-sm">successful transactions</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-yellow-100">Pending</span>
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.pendingTransactions}</div>
            <div className="text-yellow-100 text-sm">awaiting confirmation</div>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-red-100">Failed</span>
              <AlertCircle className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.failedTransactions}</div>
            <div className="text-red-100 text-sm">needs attention</div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">All Transactions</h2>
          <TransactionList />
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

export default AdminTransactions
