import { useState } from 'react'
import Layout from '../../components/Layout'
import TransactionList from '../../components/TransactionList'
import TransactionDetails from '../../components/TransactionDetails'

const MyTransactions = () => {
  const [selectedTransactionId, setSelectedTransactionId] = useState(null)

  return (
    <Layout>
      <div>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">My Transactions</h1>
            <p className="text-gray-600">View your payment history and transaction details</p>
          </div>

          <TransactionList showFilters={true} showExport={true} />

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

export default MyTransactions
