import { useState, useEffect } from 'react'
import { Search, Home, MapPin, DollarSign, Eye, Edit, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react'
import Layout from '../../components/Layout'
import { adminService } from '../../api/services/adminService'

const AdminHostels = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [hostels, setHostels] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHostels()
  }, [])

  const fetchHostels = async () => {
    try {
      setLoading(true)
      const data = await adminService.getAllHostels()
      setHostels(data)
    } catch (error) {
      console.error('Failed to fetch hostels:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredHostels = hostels.filter(hostel => {
    const matchesSearch = searchTerm === '' ||
      hostel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hostel.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hostel.owner.name.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' ||
      (filterStatus === 'active' && hostel.isActive) ||
      (filterStatus === 'inactive' && !hostel.isActive) ||
      (filterStatus === 'full' && hostel.availableRooms === 0) ||
      (filterStatus === 'available' && hostel.availableRooms > 0)

    return matchesSearch && matchesStatus
  })

  const stats = {
    total: hostels.length,
    active: hostels.filter(h => h.isActive).length,
    inactive: hostels.filter(h => !h.isActive).length,
    full: hostels.filter(h => h.availableRooms === 0).length
  }

  const getStatusBadge = (hostel) => {
    if (!hostel.isActive) {
      return <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">Inactive</span>
    }
    if (hostel.availableRooms === 0) {
      return <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Full</span>
    }
    return <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">Active</span>
  }

  const getGenderBadge = (gender) => {
    const badges = {
      'male': 'bg-blue-100 text-blue-800',
      'female': 'bg-pink-100 text-pink-800',
      'co-ed': 'bg-purple-100 text-purple-800'
    }
    return badges[gender] || 'bg-gray-100 text-gray-800'
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Hostel Management</h1>
          <p className="text-gray-600">Manage all hostels across the platform</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100">Total Hostels</span>
              <Home className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.total}</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100">Active</span>
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.active}</div>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-red-100">Inactive</span>
              <XCircle className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.inactive}</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-yellow-100">Full</span>
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold">{stats.full}</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search hostels by name, city, or owner..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('active')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === 'active'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilterStatus('inactive')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === 'inactive'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Inactive
              </button>
              <button
                onClick={() => setFilterStatus('available')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === 'available'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Available
              </button>
              <button
                onClick={() => setFilterStatus('full')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === 'full'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Full
              </button>
            </div>
          </div>
        </div>

        {/* Hostels Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHostels.map((hostel) => (
            <div key={hostel._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Image */}
              <div className="relative h-48">
                <img
                  src={hostel.images[0]?.url}
                  alt={hostel.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  {getStatusBadge(hostel)}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{hostel.name}</h3>
                
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{hostel.city}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold text-gray-800">₹{hostel.price.toLocaleString()}/month</span>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getGenderBadge(hostel.genderType)}`}>
                    {hostel.genderType}
                  </span>
                  <span className="text-sm text-gray-600">
                    {hostel.availableRooms}/{hostel.totalRooms} available
                  </span>
                </div>

                <div className="border-t pt-3 mb-3">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Owner:</span> {hostel.owner.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Bookings:</span> {hostel.bookings}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  <button className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            ))}
          </div>
        )}

        {!loading && filteredHostels.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <Home className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Hostels Found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default AdminHostels
