import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useMyHostels } from '../../hooks/useHostels'
import { useOwnerBookings } from '../../hooks/useBookings'
import { reviewService } from '../../api/services/reviewService'
import { transactionService } from '../../api/services/transactionService'
import { Star, MessageSquare, Home, Clock, StarIcon, CreditCard, Plus, TrendingUp, Building2, Users, ArrowUpRight, Sparkles } from 'lucide-react'
import Layout from '../../components/Layout'
import { motion } from 'framer-motion'

const OwnerDashboard = () => {
  const { data: hostels, isLoading: hostelsLoading } = useMyHostels()
  const { data: bookings, isLoading: bookingsLoading } = useOwnerBookings()
  const [reviews, setReviews] = useState([])
  const [transactions, setTransactions] = useState([])

  const pendingBookings = bookings?.filter(b => b.status === 'pending').length || 0
  const totalRevenue = transactions?.reduce((sum, t) => t.status === 'completed' ? sum + t.amount : sum, 0) || 0

  useEffect(() => {
    fetchReviews()
    fetchTransactions()
  }, [])

  const fetchReviews = async () => {
    try {
      const data = await reviewService.getOwnerReviews()
      setReviews(data)
    } catch (error) {
      console.error('Failed to fetch reviews:', error)
    }
  }

  const fetchTransactions = async () => {
    try {
      const data = await transactionService.getAllTransactions()
      setTransactions(data.transactions || [])
    } catch (error) {
      console.error('Failed to fetch transactions:', error)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-2">
                Owner Dashboard
              </h1>
              <p className="text-gray-600 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-yellow-500" />
                Manage your properties and bookings
              </p>
            </div>
            <Link 
              to="/owner/hostels/create"
              className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add Property
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Link>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8"
        >
          {/* Total Hostels */}
          <motion.div variants={itemVariants}>
            <Link to="/owner/hostels" className="group block">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                      <Home className="w-6 h-6 text-white" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-white/80 text-sm font-medium mb-1">Total Properties</p>
                  <p className="text-3xl font-bold text-white">
                    {hostelsLoading ? '...' : hostels?.length || 0}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Pending Bookings */}
          <motion.div variants={itemVariants}>
            <Link to="/owner/bookings" className="group block">
              <div className="relative overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    {pendingBookings > 0 && (
                      <span className="px-2.5 py-1 bg-white text-orange-600 text-xs font-bold rounded-full animate-pulse">
                        {pendingBookings}
                      </span>
                    )}
                  </div>
                  <p className="text-white/80 text-sm font-medium mb-1">Pending Bookings</p>
                  <p className="text-3xl font-bold text-white">
                    {bookingsLoading ? '...' : pendingBookings}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Reviews */}
          <motion.div variants={itemVariants}>
            <Link to="/owner/reviews" className="group block">
              <div className="relative overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                      <StarIcon className="w-6 h-6 text-white" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-white/80 text-sm font-medium mb-1">Total Reviews</p>
                  <p className="text-3xl font-bold text-white">{reviews?.length || 0}</p>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Revenue */}
          <motion.div variants={itemVariants}>
            <Link to="/owner/transactions" className="group block">
              <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-white/80 text-sm font-medium mb-1">Total Revenue</p>
                  <p className="text-3xl font-bold text-white">₹{(totalRevenue / 1000).toFixed(1)}k</p>
                </div>
              </div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-8"
        >
          <motion.div variants={itemVariants}>
            <Link to="/owner/hostels" className="group block">
              <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-purple-100 hover:border-purple-300">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform"></div>
                <div className="relative">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Manage Properties</h3>
                      <p className="text-sm text-gray-600">View and edit your listings</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-purple-600 font-semibold">View All Properties →</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
                      {hostels?.length || 0} Active
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link to="/owner/bookings" className="group block">
              <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-orange-100 hover:border-orange-300">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-orange-200/30 to-red-200/30 rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform"></div>
                <div className="relative">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Manage Bookings</h3>
                      <p className="text-sm text-gray-600">Review and approve requests</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-orange-600 font-semibold">View All Bookings →</span>
                    {pendingBookings > 0 && (
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full animate-pulse">
                        {pendingBookings} Pending
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Recent Activity Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-4 sm:gap-6"
        >
          {/* Your Properties */}
          <motion.div variants={itemVariants}>
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-blue-100">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Your Properties</h3>
                </div>
                <Link to="/owner/hostels" className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1 group">
                  View All
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
              {hostelsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : hostels && hostels.length > 0 ? (
                <div className="space-y-3">
                  {hostels.slice(0, 3).map((hostel, index) => (
                    <motion.div
                      key={hostel._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="group relative overflow-hidden bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 rounded-xl p-4 border border-blue-200 hover:border-blue-300 transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800 mb-1">{hostel.name}</p>
                          <p className="text-sm text-gray-600 flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                              {hostel.city}
                            </span>
                            <span className="text-xs">
                              {hostel.availableRooms}/{hostel.totalRooms} rooms
                            </span>
                          </p>
                        </div>
                        <div className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          hostel.availableRooms > 0 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {hostel.availableRooms > 0 ? 'Available' : 'Full'}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Building2 className="w-8 h-8 text-blue-500" />
                  </div>
                  <p className="text-gray-600 mb-3">No properties yet</p>
                  <Link to="/owner/hostels/create" className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                    Add your first property →
                  </Link>
                </div>
              )}
            </div>
          </motion.div>

          {/* Recent Reviews */}
          <motion.div variants={itemVariants}>
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-purple-100">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                    <StarIcon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Recent Reviews</h3>
                </div>
                <Link to="/owner/reviews" className="text-purple-600 hover:text-purple-700 text-sm font-semibold flex items-center gap-1 group">
                  View All
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
              {reviews && reviews.length > 0 ? (
                <div className="space-y-3">
                  {reviews.slice(0, 3).map((review, index) => (
                    <motion.div
                      key={review._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="group relative overflow-hidden bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 rounded-xl p-4 border border-purple-200 hover:border-purple-300 transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="font-semibold text-gray-800 text-sm">{review.hostel?.name}</p>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-2">{review.comment}</p>
                      {!review.reply && (
                        <Link to="/owner/reviews" className="inline-flex items-center gap-1 text-xs text-purple-600 hover:text-purple-700 font-medium">
                          <MessageSquare className="w-3 h-3" />
                          Reply to review
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <StarIcon className="w-8 h-8 text-purple-500" />
                  </div>
                  <p className="text-gray-600">No reviews yet</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="mt-6 bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-green-100"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800">Recent Transactions</h3>
            </div>
            <Link to="/owner/transactions" className="text-green-600 hover:text-green-700 text-sm font-semibold flex items-center gap-1 group">
              View All
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
          {transactions && transactions.length > 0 ? (
            <div className="space-y-3">
              {transactions.slice(0, 5).map((transaction, index) => (
                <motion.div
                  key={transaction._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative overflow-hidden bg-gradient-to-r from-green-50 to-teal-50 hover:from-green-100 hover:to-teal-100 rounded-xl p-4 border border-green-200 hover:border-green-300 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`p-2 rounded-lg ${
                        transaction.status === 'completed' ? 'bg-green-500' :
                        transaction.status === 'pending' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}>
                        <CreditCard className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 truncate">{transaction.hostel?.name || 'Payment'}</p>
                        <p className="text-xs text-gray-600 capitalize">{transaction.paymentType}</p>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-bold text-gray-900 text-lg">₹{transaction.amount.toLocaleString()}</p>
                      <span className={`inline-block text-xs px-2.5 py-1 rounded-full font-bold ${
                        transaction.status === 'completed' ? 'bg-green-100 text-green-700' :
                        transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CreditCard className="w-8 h-8 text-green-500" />
              </div>
              <p className="text-gray-600">No transactions yet</p>
            </div>
          )}
        </motion.div>
      </div>
    </Layout>
  )
}

export default OwnerDashboard
