import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { useMyBookings } from '../../hooks/useBookings'
import { useReviews } from '../../hooks/useReviews'
import { useTransactions } from '../../hooks/useTransactions'
import { Star, CreditCard, TrendingUp, Calendar, Home, Search, BookOpen, Sparkles, ArrowUpRight, User } from 'lucide-react'
import Layout from '../../components/Layout'
import { motion } from 'framer-motion'

const StudentDashboard = () => {
  const { userInfo } = useSelector((state) => state.auth)
  const { data: bookings, isLoading } = useMyBookings()
  const { reviews, getMyReviews, loading: reviewsLoading } = useReviews()
  const { transactions, getMyTransactions, loading: transactionsLoading } = useTransactions()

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

  // Fetch reviews and transactions on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching dashboard data...')
        const [reviewsData, transactionsData] = await Promise.all([
          getMyReviews().catch(err => {
            console.error('Reviews fetch error:', err)
            return []
          }),
          getMyTransactions().catch(err => {
            console.error('Transactions fetch error:', err)
            return []
          })
        ])
        console.log('Reviews:', reviewsData)
        console.log('Transactions:', transactionsData)
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      }
    }
    fetchData()
  }, [])

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Welcome, {userInfo?.name}!
            </h1>
            <p className="text-gray-600 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              Your hostel journey starts here
            </p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8"
          >
            {/* Total Bookings */}
            <motion.div variants={itemVariants}>
              <Link to="/student/bookings" className="group block">
                <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-white/80 text-sm font-medium mb-1">My Bookings</p>
                    <p className="text-3xl font-bold text-white">
                      {isLoading ? '...' : bookings?.length || 0}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Browse Hostels */}
            <motion.div variants={itemVariants}>
              <Link to="/student/hostels" className="group block">
                <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                        <Search className="w-6 h-6 text-white" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-white/80 text-sm font-medium mb-1">Browse Hostels</p>
                    <p className="text-lg font-bold text-white">Find Your Home</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* My Reviews */}
            <motion.div variants={itemVariants}>
              <Link to="/student/my-reviews" className="group block">
                <div className="relative overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                        <Star className="w-6 h-6 text-white" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-white/80 text-sm font-medium mb-1">My Reviews</p>
                    <p className="text-3xl font-bold text-white">{reviews?.length || 0}</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Transactions */}
            <motion.div variants={itemVariants}>
              <Link to="/student/my-transactions" className="group block">
                <div className="relative overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                        <CreditCard className="w-6 h-6 text-white" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-white/80 text-sm font-medium mb-1">Transactions</p>
                    <p className="text-3xl font-bold text-white">{transactions?.length || 0}</p>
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
              <Link to="/student/profile" className="group block">
                <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-blue-100 hover:border-blue-300">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform"></div>
                  <div className="relative">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl shadow-lg">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">Complete Your Profile</h3>
                        <p className="text-sm text-gray-600">Get better recommendations</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-blue-600 font-semibold">Update Profile →</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link to="/student/hostels" className="group block">
                <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-green-100 hover:border-green-300">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-green-200/30 to-emerald-200/30 rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform"></div>
                  <div className="relative">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg">
                        <Home className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">Find Your Perfect Hostel</h3>
                        <p className="text-sm text-gray-600">Browse verified hostels</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-green-600 font-semibold">Browse Now →</span>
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
            className="grid lg:grid-cols-2 gap-4 sm:gap-6 mb-8"
          >
            {/* Recent Bookings */}
            <motion.div variants={itemVariants}>
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-blue-100">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">Recent Bookings</h3>
                  </div>
                  <Link to="/student/bookings" className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1 group">
                    View All
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              {isLoading ? (
                <p className="text-gray-500">Loading...</p>
              ) : bookings && bookings.length > 0 ? (
                <div className="space-y-4">
                  {bookings.slice(0, 3).map((booking) => (
                    <div key={booking._id} className="border-l-4 border-blue-500 pl-4 py-2">
                      <p className="font-medium text-gray-900">{booking.hostel?.name}</p>
                      <p className="text-sm text-gray-500">
                        Status: <span className={`font-medium ${
                          booking.status === 'confirmed' ? 'text-green-600' :
                          booking.status === 'pending' ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>{booking.status}</span>
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <BookOpen className="w-8 h-8 text-blue-500" />
                  </div>
                  <p className="text-gray-600">No bookings yet</p>
                  <p className="text-sm text-gray-500 mt-1">Start browsing hostels!</p>
                </div>
              )}
              </div>
            </motion.div>

            {/* Recent Reviews */}
            <motion.div variants={itemVariants}>
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-orange-100">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">My Reviews</h3>
                  </div>
                  <Link to="/student/my-reviews" className="text-orange-600 hover:text-orange-700 text-sm font-semibold flex items-center gap-1 group">
                    View All
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              {reviewsLoading ? (
                <p className="text-gray-500">Loading...</p>
              ) : reviews && reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.slice(0, 3).map((review) => (
                    <div key={review._id} className="border-l-4 border-yellow-500 pl-4 py-2">
                      <p className="font-medium text-gray-900">{review.hostel?.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Star className="w-8 h-8 text-orange-500" />
                  </div>
                  <p className="text-gray-600">No reviews yet</p>
                  <p className="text-sm text-gray-500 mt-1">Book a hostel and share your experience!</p>
                </div>
              )}
              </div>
            </motion.div>
          </motion.div>

          {/* Payment History Section */}
          <div className="mt-6">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-t-lg shadow-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Payment History</h3>
                  <p className="text-purple-100">Track all your hostel payments</p>
                </div>
                <CreditCard className="w-12 h-12 opacity-80" />
              </div>
            </div>

            <div className="bg-white shadow-lg rounded-b-lg p-6">
              {transactionsLoading ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">Loading transactions...</p>
                </div>
              ) : (
                <>
              {/* Payment Stats */}
              {transactions && transactions.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 pb-6 border-b">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Total Paid</p>
                        <p className="text-2xl font-bold text-green-600">
                          ₹{transactions
                            .filter(t => t.status === 'completed')
                            .reduce((sum, t) => sum + t.amount, 0)
                            .toLocaleString()}
                        </p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-green-500" />
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Completed</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {transactions.filter(t => t.status === 'completed').length}
                        </p>
                      </div>
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        ✓
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">This Month</p>
                        <p className="text-2xl font-bold text-purple-600">
                          {transactions.filter(t => {
                            const transactionDate = new Date(t.createdAt);
                            const now = new Date();
                            return transactionDate.getMonth() === now.getMonth() && 
                                   transactionDate.getFullYear() === now.getFullYear();
                          }).length}
                        </p>
                      </div>
                      <Calendar className="w-8 h-8 text-purple-500" />
                    </div>
                  </div>
                </div>
              )}

              {/* Recent Transactions List */}
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-gray-900">Recent Payments</h4>
                <Link to="/student/my-transactions" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                  View All →
                </Link>
              </div>

              {transactions && transactions.length > 0 ? (
                <div className="space-y-3">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          transaction.status === 'completed' ? 'bg-green-100' :
                          transaction.status === 'pending' ? 'bg-yellow-100' :
                          'bg-red-100'
                        }`}>
                          <CreditCard className={`w-6 h-6 ${
                            transaction.status === 'completed' ? 'text-green-600' :
                            transaction.status === 'pending' ? 'text-yellow-600' :
                            'text-red-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{transaction.hostel?.name || 'Payment'}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-gray-500 capitalize">{transaction.paymentType} Payment</span>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-500">
                              {new Date(transaction.createdAt).toLocaleDateString('en-IN', { 
                                day: 'numeric', 
                                month: 'short',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                          {transaction.razorpayPaymentId && (
                            <p className="text-xs text-gray-400 mt-1">ID: {transaction.razorpayPaymentId}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-900">₹{transaction.amount.toLocaleString()}</p>
                        <span className={`inline-block text-xs px-3 py-1 rounded-full font-medium mt-1 ${
                          transaction.status === 'completed' ? 'bg-green-100 text-green-700' :
                          transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {transaction.status === 'completed' ? '✓ Completed' : transaction.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 mb-2">No payment history yet</p>
                  <p className="text-sm text-gray-400 mb-4">Your payments will appear here after booking a hostel</p>
                  <Link to="/student/hostels" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Browse Hostels
                  </Link>
                </div>
              )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default StudentDashboard
