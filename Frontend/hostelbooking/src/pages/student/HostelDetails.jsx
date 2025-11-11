import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { useHostel } from '../../hooks/useHostels'
import { useCreateBooking } from '../../hooks/useBookings'
import BookingModal from '../../components/BookingModal'
import HostelReviewSection from '../../components/HostelReviewSection'
import Layout from '../../components/Layout'

const HostelDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: hostel, isLoading } = useHostel(id)
  const createBooking = useCreateBooking()
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [activeTab, setActiveTab] = useState('hostel')
  const [selectedImage, setSelectedImage] = useState(null)
  const [showImageModal, setShowImageModal] = useState(false)
  const [selectedRoomType, setSelectedRoomType] = useState('')

  // Get available room types
  const roomTypes = hostel?.roomTypePricing ? Object.keys(hostel.roomTypePricing) : []
  
  // Set default room type when hostel data loads
  useState(() => {
    if (roomTypes.length > 0 && !selectedRoomType) {
      setSelectedRoomType(roomTypes[0])
    }
  }, [roomTypes.length])

  // Calculate total room images count
  const getTotalRoomImagesCount = () => {
    if (!hostel?.roomTypePricing) return 0
    return Object.values(hostel.roomTypePricing).reduce((total, roomData) => {
      return total + (roomData.images?.length || 0)
    }, 0)
  }

  const handleImageClick = (image) => {
    setSelectedImage(image)
    setShowImageModal(true)
  }

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!hostel) {
    return <div className="min-h-screen flex items-center justify-center">Hostel not found</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/student" className="text-xl font-bold text-gray-900">Hostel Finder</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/student/hostels" className="text-gray-700 hover:text-gray-900">Back to List</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              <div>
                {/* Image Tabs */}
                <div className="mb-4">
                  <div className="flex border-b border-gray-200">
                    <button
                      onClick={() => setActiveTab('hostel')}
                      className={`px-4 py-2 text-sm font-medium ${
                        activeTab === 'hostel'
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Hostel Images ({hostel.images?.length || 0})
                    </button>
                    {hostel.roomTypePricing && Object.keys(hostel.roomTypePricing).length > 0 && (
                      <button
                        onClick={() => {
                          setActiveTab('rooms')
                          if (!selectedRoomType) {
                            setSelectedRoomType(Object.keys(hostel.roomTypePricing)[0])
                          }
                        }}
                        className={`px-4 py-2 text-sm font-medium ${
                          activeTab === 'rooms'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        Room Images ({getTotalRoomImagesCount()})
                      </button>
                    )}
                  </div>
                </div>

                {/* Image Display */}
                {activeTab === 'hostel' && (
                  <div>
                    <div className="h-64 bg-gray-200 rounded-lg mb-4 cursor-pointer" onClick={() => hostel.images?.[0] && handleImageClick(hostel.images[0])}>
                      {hostel.images?.[0]?.url ? (
                        <img src={hostel.images[0].url} alt={hostel.name} className="w-full h-full object-cover rounded-lg hover:opacity-90 transition-opacity" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">No Hostel Images</div>
                      )}
                    </div>
                    {hostel.images?.length > 1 && (
                      <div className="grid grid-cols-4 gap-2">
                        {hostel.images.slice(1, 9).map((img, idx) => (
                          <img 
                            key={idx} 
                            src={img.url} 
                            alt="" 
                            className="h-16 w-full object-cover rounded cursor-pointer hover:opacity-80 transition-opacity" 
                            onClick={() => handleImageClick(img)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'rooms' && (
                  <div>
                    {/* Main Room Image Display */}
                    <div className="h-64 bg-gray-200 rounded-lg mb-4 cursor-pointer">
                      {selectedRoomType && hostel.roomTypePricing[selectedRoomType]?.images?.[0]?.url ? (
                        <img 
                          src={hostel.roomTypePricing[selectedRoomType].images.find(img => img.isPrimary)?.url || hostel.roomTypePricing[selectedRoomType].images[0].url} 
                          alt={`${selectedRoomType} room`} 
                          className="w-full h-full object-cover rounded-lg hover:opacity-90 transition-opacity" 
                          onClick={() => handleImageClick(hostel.roomTypePricing[selectedRoomType].images.find(img => img.isPrimary) || hostel.roomTypePricing[selectedRoomType].images[0])}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <div className="text-center">
                            <p>No {selectedRoomType || 'Room'} Images Available</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Room Type Selection Buttons */}
                    {hostel.roomTypePricing && Object.keys(hostel.roomTypePricing).length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {Object.keys(hostel.roomTypePricing).map((roomType) => (
                            <button
                              key={roomType}
                              onClick={() => setSelectedRoomType(roomType)}
                              className={`px-3 py-1 text-sm rounded-full ${
                                selectedRoomType === roomType
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {roomType} ({hostel.roomTypePricing[roomType]?.images?.length || 0})
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Room Images Gallery */}
                    {selectedRoomType && hostel.roomTypePricing[selectedRoomType]?.images?.length > 0 && (
                      <div className="grid grid-cols-4 gap-2">
                        {hostel.roomTypePricing[selectedRoomType].images.slice(0, 8).map((img, idx) => (
                          <img 
                            key={idx} 
                            src={img.url} 
                            alt={`${selectedRoomType} room`} 
                            className={`h-16 w-full object-cover rounded cursor-pointer hover:opacity-80 transition-opacity ${
                              img.isPrimary ? 'ring-2 ring-blue-500 ring-offset-1' : ''
                            }`}
                            onClick={() => handleImageClick(img)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                {activeTab === 'hostel' ? (
                  <>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{hostel.name}</h1>
                    <p className="text-gray-600 mb-4">{hostel.address}, {hostel.city}</p>
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm capitalize">
                        {hostel.genderType}
                      </span>
                      {hostel.advanceAmount && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          Advance: ₹{hostel.advanceAmount}
                        </span>
                      )}
                    </div>

                    {/* Room Types & Pricing */}
                    <div className="mb-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Room Types & Pricing</h3>
                      {hostel.roomTypePricing && Object.keys(hostel.roomTypePricing).length > 0 ? (
                        <div className="space-y-3">
                          {Object.entries(hostel.roomTypePricing).map(([type, data]) => (
                            <div key={type} className="border border-gray-200 rounded-lg p-4">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h4 className="font-medium text-gray-900 capitalize">{type}</h4>
                                  <p className="text-sm text-gray-600">
                                    {data.availableRooms} available out of {data.totalRooms} rooms
                                  </p>
                                </div>
                                <div className="text-right">
                                  <span className="text-xl font-bold text-blue-600">₹{data.price}</span>
                                  <p className="text-sm text-gray-500">/month</p>
                                </div>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${
                                    data.availableRooms > 0 ? 'bg-green-500' : 'bg-red-500'
                                  }`}
                                  style={{ 
                                    width: `${(data.availableRooms / data.totalRooms) * 100}%` 
                                  }}
                                ></div>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                {data.availableRooms > 0 
                                  ? `${Math.round((data.availableRooms / data.totalRooms) * 100)}% available`
                                  : 'Fully booked'
                                }
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="font-medium text-gray-900">Standard Room</h4>
                              <p className="text-sm text-gray-600">
                                {hostel.availableRooms} available out of {hostel.totalRooms} rooms
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="text-xl font-bold text-blue-600">₹{hostel.price}</span>
                              <p className="text-sm text-gray-500">/month</p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                hostel.availableRooms > 0 ? 'bg-green-500' : 'bg-red-500'
                              }`}
                              style={{ 
                                width: `${(hostel.availableRooms / hostel.totalRooms) * 100}%` 
                              }}
                            ></div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {hostel.availableRooms > 0 
                              ? `${Math.round((hostel.availableRooms / hostel.totalRooms) * 100)}% available`
                              : 'Fully booked'
                            }
                          </p>
                        </div>
                      )}
                    </div>
                    <p className="text-gray-700 mb-4">{hostel.description}</p>
                    
                    <div className="mb-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Facilities</h3>
                      <div className="flex flex-wrap gap-2">
                        {hostel.facilities?.map((facility, idx) => (
                          <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>

                    {hostel.rules?.length > 0 && (
                      <div className="mb-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Rules</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          {hostel.rules.map((rule, idx) => (
                            <li key={idx}>{rule}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <button
                      onClick={() => setShowBookingForm(true)}
                      className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors"
                      disabled={hostel.availableRooms === 0}
                    >
                      {hostel.availableRooms === 0 ? 'No Rooms Available' : 'Book Now'}
                    </button>
                  </>
                ) : (
                  <>
                    {/* Room Images View - Only show Room Types & Pricing */}
                    <div className="mb-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Room Types & Pricing</h3>
                      {hostel.roomTypePricing && Object.keys(hostel.roomTypePricing).length > 0 ? (
                        <div className="space-y-3">
                          {Object.entries(hostel.roomTypePricing).map(([type, data]) => (
                            <div key={type} className="border border-gray-200 rounded-lg p-4">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h4 className="font-medium text-gray-900 capitalize">{type}</h4>
                                  <p className="text-sm text-gray-600">
                                    {data.availableRooms} available out of {data.totalRooms} rooms
                                  </p>
                                </div>
                                <div className="text-right">
                                  <span className="text-xl font-bold text-blue-600">₹{data.price}</span>
                                  <p className="text-sm text-gray-500">/month</p>
                                </div>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${
                                    data.availableRooms > 0 ? 'bg-green-500' : 'bg-red-500'
                                  }`}
                                  style={{ 
                                    width: `${(data.availableRooms / data.totalRooms) * 100}%` 
                                  }}
                                ></div>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                {data.availableRooms > 0 
                                  ? `${Math.round((data.availableRooms / data.totalRooms) * 100)}% available`
                                  : 'Fully booked'
                                }
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="font-medium text-gray-900">Standard Room</h4>
                              <p className="text-sm text-gray-600">
                                {hostel.availableRooms} available out of {hostel.totalRooms} rooms
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="text-xl font-bold text-blue-600">₹{hostel.price}</span>
                              <p className="text-sm text-gray-500">/month</p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                hostel.availableRooms > 0 ? 'bg-green-500' : 'bg-red-500'
                              }`}
                              style={{ 
                                width: `${(hostel.availableRooms / hostel.totalRooms) * 100}%` 
                              }}
                            ></div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {hostel.availableRooms > 0 
                              ? `${Math.round((hostel.availableRooms / hostel.totalRooms) * 100)}% available`
                              : 'Fully booked'
                            }
                          </p>
                        </div>
                      )}
                    </div>
                  </>
                )}


              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mt-6">
            <HostelReviewSection hostelId={id} />
          </div>
        </div>
      </main>

      <BookingModal
        isOpen={showBookingForm}
        onClose={() => setShowBookingForm(false)}
        hostel={hostel}
        isLoading={createBooking.isPending}
        onSubmit={(values) => {
          createBooking.mutate(
            {
              hostelId: id,
              ...values,
            },
            {
              onSuccess: () => {
                setShowBookingForm(false)
                alert('Booking created successfully! Waiting for owner confirmation.')
                navigate('/student/bookings')
              },
            }
          )
        }}
      />

      {/* Image Modal */}
      {showImageModal && selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={selectedImage.url}
              alt="Full size"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default HostelDetails
