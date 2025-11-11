import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter } from 'lucide-react'
import { useHostels, useCities } from '../../hooks/useHostels'
import Layout from '../../components/Layout'

const HostelList = () => {
  const [filters, setFilters] = useState({
    city: '',
    genderType: '',
    minPrice: '',
    maxPrice: '',
    search: '',
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const { data: hostels, isLoading } = useHostels({
    ...filters,
    search: searchQuery,
  })
  const { data: cities } = useCities()

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <Layout>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse Hostels</h2>

          {/* Search Bar with Filter Icon */}
          <div className="bg-white p-4 rounded-lg shadow mb-6">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search hostels by name, city, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-3 border rounded-lg transition-colors ${
                  showFilters
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Filter className="w-5 h-5" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="bg-white p-4 rounded-lg shadow mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <select
                  name="city"
                  value={filters.city}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">All Cities</option>
                  {cities?.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender Type</label>
                <select
                  name="genderType"
                  value={filters.genderType}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">All Types</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
                <input
                  type="text"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  placeholder="Min"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
                <input
                  type="text"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  placeholder="Max"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading hostels...</p>
            </div>
          ) : hostels && hostels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hostels.map((hostel) => (
                <Link
                  key={hostel._id}
                  to={`/student/hostels/${hostel._id}`}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <div className="h-48 bg-gray-200">
                    {hostel.images?.[0]?.url ? (
                      <img
                        src={hostel.images[0].url}
                        alt={hostel.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{hostel.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{hostel.city}</p>
                    
                    {/* Address */}
                    {hostel.address && (
                      <p className="text-xs text-gray-500 mb-2 line-clamp-1">
                        📍 {hostel.address}
                      </p>
                    )}
                    
                    <div className="space-y-2">
                      {/* Room Types & Pricing */}
                      {hostel.roomTypePricing && Object.keys(hostel.roomTypePricing).length > 0 ? (
                        <>
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-700">Room Types:</span>
                            <span className="text-sm text-gray-500 capitalize">{hostel.genderType}</span>
                          </div>
                          {Object.entries(hostel.roomTypePricing).slice(0, 2).map(([type, data]) => (
                            <div key={type} className="flex justify-between items-center text-sm">
                              <div className="flex flex-col">
                                <span className="text-gray-600">{type}</span>
                                <span className="text-xs text-gray-500">{data.availableRooms}/{data.totalRooms} rooms</span>
                              </div>
                              <span className="font-bold text-blue-600">₹{data.price}/mo</span>
                            </div>
                          ))}
                          {Object.keys(hostel.roomTypePricing).length > 2 && (
                            <div className="text-xs text-gray-500 text-center">
                              +{Object.keys(hostel.roomTypePricing).length - 2} more types
                            </div>
                          )}
                          <div className="flex justify-between items-center text-sm pt-2 border-t">
                            <span className="text-gray-500">{hostel.availableRooms} rooms available</span>
                            <span className="text-green-600 font-semibold">
                              Advance: {hostel.advanceAmount ? `₹${hostel.advanceAmount}` : '₹0'}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-blue-600">₹{hostel.price}/month</span>
                            <span className="text-sm text-gray-500 capitalize">{hostel.genderType}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">{hostel.availableRooms} rooms available</span>
                            <span className="text-green-600 font-semibold">
                              Advance: {hostel.advanceAmount ? `₹${hostel.advanceAmount}` : '₹0'}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No hostels found matching your criteria.</p>
            </div>
          )}
    </Layout>
  )
}

export default HostelList
