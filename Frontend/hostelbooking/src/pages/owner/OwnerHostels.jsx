import { Link } from 'react-router-dom'
import { useMyHostels, useDeleteHostel, useCreateHostel, useUpdateHostel } from '../../hooks/useHostels'
import { useState } from 'react'
import CreateHostelModal from '../../components/CreateHostelModal'
import ConfirmModal from '../../components/ConfirmModal'
import HostelViewModal from '../../components/HostelViewModal'
import Layout from '../../components/Layout'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Building2, 
  Plus, 
  MapPin, 
  Eye, 
  Edit, 
  Trash2, 
  Home,
  Users,
  DollarSign,
  Sparkles,
  TrendingUp,
  Image as ImageIcon
} from 'lucide-react'

const OwnerHostels = () => {
  const { data: hostels, isLoading } = useMyHostels()
  const deleteHostel = useDeleteHostel()
  const createHostel = useCreateHostel()
  const updateHostel = useUpdateHostel()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [hostelToDelete, setHostelToDelete] = useState(null)
  const [hostelToView, setHostelToView] = useState(null)

  const handleDelete = (hostel) => {
    setHostelToDelete(hostel)
    setShowDeleteModal(true)
  }

  const handleView = (hostel) => {
    setHostelToView(hostel)
    setShowViewModal(true)
  }

  const handleUpdateImages = (hostelId, imageType, images) => {
    // Create the update payload
    const updateData = {}
    
    if (imageType === 'hostel') {
      updateData.images = images
    } else {
      // Room type images
      updateData.roomTypePricing = {
        ...hostelToView.roomTypePricing,
        [imageType]: {
          ...hostelToView.roomTypePricing[imageType],
          images: images
        }
      }
    }

    updateHostel.mutate(
      { id: hostelId, hostelData: updateData },
      {
        onSuccess: (updatedHostel) => {
          // Update the hostel in view
          setHostelToView(updatedHostel)
        }
      }
    )
  }

  const confirmDelete = () => {
    if (hostelToDelete) {
      deleteHostel.mutate(hostelToDelete._id, {
        onSuccess: () => {
          setShowDeleteModal(false)
          setHostelToDelete(null)
        }
      })
    }
  }

  const handleCreateHostel = (values) => {
    const cleanedValues = {
      ...values,
      facilities: values.facilities.filter(f => f.trim()),
      rules: values.rules.filter(r => r.trim()),
    }
    createHostel.mutate(cleanedValues, {
      onSuccess: () => {
        setShowCreateModal(false)
      },
    })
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
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-2xl shadow-lg">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                    My Properties
                  </h1>
                  <p className="text-gray-600 flex items-center gap-2 mt-1">
                    <Sparkles className="w-4 h-4 text-yellow-500" />
                    Manage your hostel listings
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Add Property
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </button>
            </div>
          </motion.div>

          {isLoading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600 font-medium">Loading your properties...</p>
            </motion.div>
          ) : hostels && hostels.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {hostels.map((hostel, index) => (
                <motion.div
                  key={hostel._id}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-gray-200"
                >
                  {/* Image Section */}
                  <div 
                    className="relative h-56 bg-gradient-to-br from-purple-100 to-blue-100 cursor-pointer overflow-hidden"
                    onClick={() => handleView(hostel)}
                  >
                    {hostel.images?.[0]?.url ? (
                      <img 
                        src={hostel.images[0].url} 
                        alt={hostel.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                        <ImageIcon className="w-16 h-16 mb-2" />
                        <span className="text-sm">No Image</span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-gray-700 shadow-lg">
                      #{index + 1}
                    </div>
                    {hostel.availableRooms > 0 ? (
                      <div className="absolute top-3 left-3 px-3 py-1 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg">
                        Available
                      </div>
                    ) : (
                      <div className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white rounded-full text-xs font-bold shadow-lg">
                        Full
                      </div>
                    )}
                  </div>

                  {/* Content Section */}
                  <div className="p-5 space-y-4">
                    {/* Title & Location */}
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-purple-600 transition-colors">
                        {hostel.name}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 text-purple-500" />
                        <span className="text-sm font-medium">{hostel.city}</span>
                      </div>
                      {hostel.address && (
                        <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                          {hostel.address}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    {hostel.description && (
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {hostel.description}
                      </p>
                    )}

                    {/* Pricing Info */}
                    <div className="space-y-2">
                      {hostel.roomTypePricing && Object.keys(hostel.roomTypePricing).length > 0 ? (
                        <div className="space-y-2">
                          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Room Types</div>
                          {Object.entries(hostel.roomTypePricing).slice(0, 2).map(([type, data]) => (
                            <div key={type} className="flex justify-between items-center p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                              <div className="flex flex-col">
                                <span className="text-sm font-semibold text-gray-700">{type}</span>
                                <span className="text-xs text-gray-500 flex items-center gap-1">
                                  <Home className="w-3 h-3" />
                                  {data.availableRooms}/{data.totalRooms} rooms
                                </span>
                              </div>
                              <div className="text-right">
                                <div className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                  ₹{data.price}
                                </div>
                                <div className="text-xs text-gray-500">/month</div>
                              </div>
                            </div>
                          ))}
                          {Object.keys(hostel.roomTypePricing).length > 2 && (
                            <div className="text-xs text-center text-purple-600 font-medium">
                              +{Object.keys(hostel.roomTypePricing).length - 2} more types
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex justify-between items-center p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-5 h-5 text-purple-600" />
                            <div>
                              <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                ₹{hostel.price}
                              </div>
                              <div className="text-xs text-gray-500">per month</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold text-gray-700">{hostel.availableRooms}/{hostel.totalRooms}</div>
                            <div className="text-xs text-gray-500">available</div>
                          </div>
                        </div>
                      )}

                      {/* Advance Amount */}
                      <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                        <span className="text-xs font-semibold text-gray-600">Advance Amount</span>
                        <span className="text-sm font-bold text-green-600">
                          ₹{hostel.advanceAmount || 0}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleView(hostel)}
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </motion.button>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1"
                      >
                        <Link
                          to={`/owner/hostels/edit/${hostel._id}`}
                          className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </Link>
                      </motion.div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDelete(hostel)}
                        disabled={deleteHostel.isPending}
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200"
            >
              <div className="max-w-md mx-auto px-6">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building2 className="w-12 h-12 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">No Properties Yet</h3>
                <p className="text-gray-600 mb-6">
                  Start your journey by adding your first hostel property. It only takes a few minutes!
                </p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add Your First Property
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <CreateHostelModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateHostel}
        isLoading={createHostel.isPending}
      />

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setHostelToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Hostel"
        message={`Are you sure you want to delete "${hostelToDelete?.name}"? This action cannot be undone and will affect all associated bookings.`}
        confirmText="Yes, Delete Hostel"
        cancelText="Cancel"
        isLoading={deleteHostel.isPending}
        variant="danger"
      />

      <HostelViewModal
        isOpen={showViewModal}
        onClose={() => {
          setShowViewModal(false)
          setHostelToView(null)
        }}
        hostel={hostelToView}
        onUpdateImages={handleUpdateImages}
      />
    </Layout>
  )
}

export default OwnerHostels
