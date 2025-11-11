import { Link, useParams, useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik'
import { hostelSchema } from '../../utils/validationSchemas'
import { useHostel, useUpdateHostel } from '../../hooks/useHostels'
import { useState, useRef, useEffect } from 'react'
import { X, ChevronDown } from 'lucide-react'

const EditHostel = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: hostel, isLoading } = useHostel(id)
  const updateHostel = useUpdateHostel()
  
  const [showCustomFacility, setShowCustomFacility] = useState(false)
  const [customFacility, setCustomFacility] = useState('')
  const [showCustomRule, setShowCustomRule] = useState(false)
  const [customRule, setCustomRule] = useState('')
  const [showFacilitiesDropdown, setShowFacilitiesDropdown] = useState(false)
  const [showRulesDropdown, setShowRulesDropdown] = useState(false)
  const [showCityDropdown, setShowCityDropdown] = useState(false)
  const [showCustomCity, setShowCustomCity] = useState(false)
  const [customCity, setCustomCity] = useState('')
  const [showRoomTypeDropdown, setShowRoomTypeDropdown] = useState(false)
  const [showCustomRoomType, setShowCustomRoomType] = useState(false)
  const [customRoomType, setCustomRoomType] = useState('')
  const [roomImages, setRoomImages] = useState({})
  
  const facilitiesDropdownRef = useRef(null)
  const rulesDropdownRef = useRef(null)
  const cityDropdownRef = useRef(null)
  const roomTypeDropdownRef = useRef(null)

  // Initialize room images when hostel data loads
  useEffect(() => {
    if (hostel?.roomTypePricing) {
      const images = {}
      Object.keys(hostel.roomTypePricing).forEach(key => {
        images[key] = hostel.roomTypePricing[key]?.images || []
      })
      setRoomImages(images)
    }
  }, [hostel])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (facilitiesDropdownRef.current && !facilitiesDropdownRef.current.contains(event.target)) {
        setShowFacilitiesDropdown(false)
      }
      if (rulesDropdownRef.current && !rulesDropdownRef.current.contains(event.target)) {
        setShowRulesDropdown(false)
      }
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target)) {
        setShowCityDropdown(false)
        setShowCustomCity(false)
      }
      if (roomTypeDropdownRef.current && !roomTypeDropdownRef.current.contains(event.target)) {
        setShowRoomTypeDropdown(false)
        setShowCustomRoomType(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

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
              <Link to="/owner" className="text-xl font-bold text-gray-900">Hostel Finder</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Hostel</h2>

          <div className="bg-white shadow rounded-lg p-6">
            <Formik
              initialValues={{
                name: hostel.name || '',
                city: hostel.city || '',
                address: hostel.address || '',
                advanceAmount: hostel.advanceAmount || '',
                genderType: hostel.genderType || 'male',
                description: hostel.description || '',
                facilities: hostel.facilities?.length ? hostel.facilities : [''],
                rules: hostel.rules?.length ? hostel.rules : [''],
                images: hostel.images || [],
                roomTypePricing: hostel.roomTypePricing || {},
              }}
              validationSchema={hostelSchema}
              onSubmit={(values) => {
                // Add room images to each room type
                const roomTypePricingWithImages = {}
                Object.keys(values.roomTypePricing).forEach(roomType => {
                  roomTypePricingWithImages[roomType] = {
                    ...values.roomTypePricing[roomType],
                    images: roomImages[roomType] || []
                  }
                })
                
                const cleanedValues = {
                  ...values,
                  facilities: values.facilities.filter(f => f.trim()),
                  rules: values.rules.filter(r => r.trim()),
                  roomTypePricing: roomTypePricingWithImages
                }
                updateHostel.mutate(
                  { id, hostelData: cleanedValues },
                  { onSuccess: () => navigate('/owner/hostels') }
                )
              }}
            >
              {({ values, isSubmitting, setFieldValue }) => (
                <Form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hostel Name</label>
                    <Field name="name" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                    <ErrorMessage name="name" component="div" className="text-red-600 text-sm mt-1" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Field name="city">
                      {({ field, form }) => {
                        const commonCities = [
                          'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
                          'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
                          'Chandigarh', 'Kochi', 'Indore', 'Bhopal', 'Nagpur',
                          'Coimbatore', 'Visakhapatnam', 'Surat', 'Vadodara', 'Mysore'
                        ]

                        return (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                            <div className="relative" ref={cityDropdownRef}>
                              <button
                                type="button"
                                onClick={() => setShowCityDropdown(!showCityDropdown)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                              >
                                <span className={values.city ? 'text-gray-900' : 'text-gray-500'}>
                                  {values.city || 'Select a city...'}
                                </span>
                                <ChevronDown className={`w-4 h-4 transition-transform ${showCityDropdown ? 'rotate-180' : ''}`} />
                              </button>
                              
                              {showCityDropdown && (
                                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                  {commonCities.map((city) => (
                                    <button
                                      key={city}
                                      type="button"
                                      onClick={() => {
                                        form.setFieldValue('city', city)
                                        setShowCityDropdown(false)
                                      }}
                                      className="w-full text-left px-3 py-2 hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-100"
                                    >
                                      <span className="text-sm text-gray-700">{city}</span>
                                    </button>
                                  ))}
                                  
                                  {!showCustomCity ? (
                                    <button
                                      type="button"
                                      onClick={() => setShowCustomCity(true)}
                                      className="w-full flex items-center px-3 py-2 hover:bg-green-50 cursor-pointer transition-colors text-green-600 font-medium"
                                    >
                                      <X className="w-4 h-4 rotate-45 mr-2" />
                                      <span className="text-sm">Add Custom City</span>
                                    </button>
                                  ) : (
                                    <div className="p-3 bg-green-50 border-t border-green-200">
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          value={customCity}
                                          onChange={(e) => setCustomCity(e.target.value)}
                                          placeholder="Enter city name..."
                                          className="flex-1 px-3 py-2 text-sm border border-green-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                          onKeyPress={(e) => {
                                            if (e.key === 'Enter') {
                                              e.preventDefault()
                                              if (customCity.trim()) {
                                                form.setFieldValue('city', customCity.trim())
                                                setCustomCity('')
                                                setShowCustomCity(false)
                                                setShowCityDropdown(false)
                                              }
                                            }
                                          }}
                                          autoFocus
                                        />
                                        <button
                                          type="button"
                                          onClick={() => {
                                            if (customCity.trim()) {
                                              form.setFieldValue('city', customCity.trim())
                                              setCustomCity('')
                                              setShowCustomCity(false)
                                              setShowCityDropdown(false)
                                            }
                                          }}
                                          className="px-3 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                                        >
                                          Add
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setShowCustomCity(false)
                                            setCustomCity('')
                                          }}
                                          className="px-3 py-2 bg-gray-400 text-white text-sm rounded-md hover:bg-gray-500 transition-colors"
                                        >
                                          <X className="w-4 h-4" />
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                            <ErrorMessage name="city" component="div" className="text-red-600 text-sm mt-1" />
                          </div>
                        )
                      }}
                    </Field>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender Type</label>
                      <Field as="select" name="genderType" className="w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="co-ed">Co-ed</option>
                      </Field>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <Field as="textarea" name="address" rows="2" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                    <ErrorMessage name="address" component="div" className="text-red-600 text-sm mt-1" />
                  </div>

                  {/* Room Type & Pricing Section - Same as CreateHostelModal */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Room Types & Monthly Rent</label>
                    
                    {/* Selected Room Types with Details */}
                    {Object.keys(values.roomTypePricing).length > 0 && (
                      <div className="mb-3 space-y-2">
                        {Object.entries(values.roomTypePricing).map(([roomType, data]) => {
                          const roomData = typeof data === 'object' ? data : { price: data, totalRooms: '', availableRooms: '' }
                          return (
                            <div key={roomType} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                              <div className="flex-1">
                                <span className="text-sm font-medium text-purple-900">{roomType}</span>
                                <div className="flex gap-3 mt-1 text-xs text-gray-600">
                                  {roomData.price && <span>₹{roomData.price}/month</span>}
                                  {roomData.totalRooms && <span>• Total: {roomData.totalRooms}</span>}
                                  {roomData.availableRooms && <span>• Available: {roomData.availableRooms}</span>}
                                  {roomImages[roomType]?.length > 0 && <span>• {roomImages[roomType].length} images</span>}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  const newPricing = { ...values.roomTypePricing }
                                  delete newPricing[roomType]
                                  setFieldValue('roomTypePricing', newPricing)
                                  // Also remove images for this room type
                                  const newImages = { ...roomImages }
                                  delete newImages[roomType]
                                  setRoomImages(newImages)
                                }}
                                className="p-1 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          )
                        })}
                      </div>
                    )}

                    {/* Dropdown Menu */}
                    <div className="relative mb-2" ref={roomTypeDropdownRef}>
                      <button
                        type="button"
                        onClick={() => setShowRoomTypeDropdown(!showRoomTypeDropdown)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <span className="text-gray-700">Add room type...</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${showRoomTypeDropdown ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {showRoomTypeDropdown && (
                        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                          {['Single', 'Double', 'Triple', 'Four Sharing', 'Dormitory', 'Private Room', 'Shared Room']
                            .filter(rt => !values.roomTypePricing[rt])
                            .map((roomType) => (
                              <button
                                key={roomType}
                                type="button"
                                onClick={() => {
                                  setFieldValue(`roomTypePricing.${roomType}`, { price: '', totalRooms: '', availableRooms: '' })
                                  setShowRoomTypeDropdown(false)
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-purple-50 cursor-pointer transition-colors border-b border-gray-100"
                              >
                                <span className="text-sm text-gray-700">{roomType}</span>
                              </button>
                            ))}
                          
                          {/* Add Custom Room Type */}
                          {!showCustomRoomType ? (
                            <button
                              type="button"
                              onClick={() => setShowCustomRoomType(true)}
                              className="w-full flex items-center px-3 py-2 hover:bg-green-50 cursor-pointer transition-colors text-green-600 font-medium"
                            >
                              <X className="w-4 h-4 rotate-45 mr-2" />
                              <span className="text-sm">Add Custom Room Type</span>
                            </button>
                          ) : (
                            <div className="p-3 bg-green-50 border-t border-green-200">
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={customRoomType}
                                  onChange={(e) => setCustomRoomType(e.target.value)}
                                  placeholder="Enter room type..."
                                  className="flex-1 px-3 py-2 text-sm border border-green-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                  onKeyPress={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault()
                                      if (customRoomType.trim() && !values.roomTypePricing[customRoomType.trim()]) {
                                        setFieldValue(`roomTypePricing.${customRoomType.trim()}`, { price: '', totalRooms: '', availableRooms: '' })
                                        setCustomRoomType('')
                                        setShowCustomRoomType(false)
                                        setShowRoomTypeDropdown(false)
                                      }
                                    }
                                  }}
                                  autoFocus
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (customRoomType.trim() && !values.roomTypePricing[customRoomType.trim()]) {
                                      setFieldValue(`roomTypePricing.${customRoomType.trim()}`, { price: '', totalRooms: '', availableRooms: '' })
                                      setCustomRoomType('')
                                      setShowCustomRoomType(false)
                                      setShowRoomTypeDropdown(false)
                                    }
                                  }}
                                  className="px-3 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                                >
                                  Add
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setShowCustomRoomType(false)
                                    setCustomRoomType('')
                                  }}
                                  className="px-3 py-2 bg-gray-400 text-white text-sm rounded-md hover:bg-gray-500 transition-colors"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Price, Total & Available Rooms Input for Selected Room Types */}
                    {Object.keys(values.roomTypePricing).length > 0 && (
                      <div className="mt-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <label className="block text-sm font-medium text-blue-900 mb-3">Set Details for Each Room Type</label>
                        <div className="space-y-4">
                          {Object.keys(values.roomTypePricing).map((roomType) => {
                            const roomData = typeof values.roomTypePricing[roomType] === 'object' 
                              ? values.roomTypePricing[roomType] 
                              : { price: values.roomTypePricing[roomType] || '', totalRooms: '', availableRooms: '' }
                            
                            return (
                              <div key={roomType} className="p-3 bg-white rounded-lg border border-blue-300">
                                <label className="block text-sm font-semibold text-gray-800 mb-2">{roomType}</label>
                                <div className="grid grid-cols-3 gap-3 mb-3">
                                  <div>
                                    <label className="block text-xs text-gray-600 mb-1">Monthly Rent</label>
                                    <div className="relative">
                                      <span className="absolute left-2 top-2 text-gray-500 text-xs">₹</span>
                                      <input
                                        type="number"
                                        value={roomData.price || ''}
                                        onChange={(e) => setFieldValue(`roomTypePricing.${roomType}.price`, e.target.value)}
                                        placeholder="5000"
                                        className="w-full pl-6 pr-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                      />
                                    </div>
                                  </div>
                                  <div>
                                    <label className="block text-xs text-gray-600 mb-1">Total Rooms</label>
                                    <input
                                      type="number"
                                      value={roomData.totalRooms || ''}
                                      onChange={(e) => setFieldValue(`roomTypePricing.${roomType}.totalRooms`, e.target.value)}
                                      placeholder="10"
                                      className="w-full px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-xs text-gray-600 mb-1">Available Rooms</label>
                                    <input
                                      type="number"
                                      value={roomData.availableRooms || ''}
                                      onChange={(e) => setFieldValue(`roomTypePricing.${roomType}.availableRooms`, e.target.value)}
                                      placeholder="10"
                                      className="w-full px-2 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    />
                                  </div>
                                </div>
                                
                                {/* Room Images Note */}
                                <div className="text-xs text-gray-600">
                                  {roomImages[roomType]?.length > 0 ? (
                                    <span className="text-green-600">✓ {roomImages[roomType].length} images uploaded</span>
                                  ) : (
                                    <span className="text-gray-500">No images uploaded for this room type</span>
                                  )}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    <ErrorMessage name="roomTypePricing" component="div" className="text-red-600 text-sm mt-1" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Advance Amount (₹)</label>
                    <Field 
                      type="number" 
                      name="advanceAmount" 
                      placeholder="10000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                    />
                    <ErrorMessage name="advanceAmount" component="div" className="text-red-600 text-sm mt-1" />
                    <p className="text-xs text-gray-500 mt-1">
                      This amount applies to all room types
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <Field as="textarea" name="description" rows="4" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                    <ErrorMessage name="description" component="div" className="text-red-600 text-sm mt-1" />
                  </div>

                  <FieldArray name="facilities">
                    {({ push, remove }) => {
                      const commonFacilities = [
                        'WiFi',
                        'AC',
                        'Laundry',
                        'Hot Water',
                        'Parking',
                        'Security',
                        'CCTV',
                        'Gym',
                        'Mess/Food',
                        'Power Backup',
                        'Study Room',
                        'Common Area',
                        'Refrigerator',
                        'Water Purifier',
                        'Housekeeping'
                      ]

                      return (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Facilities</label>
                          
                          {/* Selected Facilities */}
                          {values.facilities.length > 0 && values.facilities.some(f => f.trim()) && (
                            <div className="flex flex-wrap gap-2 mb-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                              {values.facilities.map((facility, index) => 
                                facility.trim() && (
                                  <span 
                                    key={index}
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-full"
                                  >
                                    {facility}
                                    <button
                                      type="button"
                                      onClick={() => remove(index)}
                                      className="hover:bg-blue-700 rounded-full p-0.5 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                )
                              )}
                            </div>
                          )}

                          {/* Dropdown Menu */}
                          <div className="relative flex-1 mb-2" ref={facilitiesDropdownRef}>
                            <button
                              type="button"
                              onClick={() => setShowFacilitiesDropdown(!showFacilitiesDropdown)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between hover:bg-gray-50 transition-colors"
                            >
                              <span className="text-gray-700">Select facilities...</span>
                              <ChevronDown className={`w-4 h-4 transition-transform ${showFacilitiesDropdown ? 'rotate-180' : ''}`} />
                            </button>
                            
                            {showFacilitiesDropdown && (
                              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                {commonFacilities
                                  .filter(f => !values.facilities.includes(f))
                                  .map((facility) => (
                                    <label
                                      key={facility}
                                      className="flex items-center px-3 py-2 hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-100"
                                    >
                                      <input
                                        type="checkbox"
                                        onChange={(e) => {
                                          if (e.target.checked) {
                                            push(facility)
                                          }
                                        }}
                                        className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                      />
                                      <span className="text-sm text-gray-700">{facility}</span>
                                    </label>
                                  ))}
                                {commonFacilities.filter(f => !values.facilities.includes(f)).length === 0 && (
                                  <div className="px-3 py-2 text-sm text-gray-500 border-b border-gray-100">All facilities selected</div>
                                )}
                                
                                {/* Add Custom Option */}
                                {!showCustomFacility ? (
                                  <button
                                    type="button"
                                    onClick={() => setShowCustomFacility(true)}
                                    className="w-full flex items-center px-3 py-2 hover:bg-green-50 cursor-pointer transition-colors text-green-600 font-medium"
                                  >
                                    <X className="w-4 h-4 rotate-45 mr-2" />
                                    <span className="text-sm">Add Custom Facility</span>
                                  </button>
                                ) : (
                                  <div className="p-3 bg-green-50 border-t border-green-200">
                                    <div className="flex gap-2">
                                      <input
                                        type="text"
                                        value={customFacility}
                                        onChange={(e) => setCustomFacility(e.target.value)}
                                        placeholder="Enter custom facility..."
                                        className="flex-1 px-3 py-2 text-sm border border-green-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        onKeyPress={(e) => {
                                          if (e.key === 'Enter') {
                                            e.preventDefault()
                                            if (customFacility.trim() && !values.facilities.includes(customFacility.trim())) {
                                              push(customFacility.trim())
                                              setCustomFacility('')
                                              setShowCustomFacility(false)
                                            }
                                          }
                                        }}
                                        autoFocus
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (customFacility.trim() && !values.facilities.includes(customFacility.trim())) {
                                            push(customFacility.trim())
                                            setCustomFacility('')
                                            setShowCustomFacility(false)
                                          }
                                        }}
                                        className="px-3 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                                      >
                                        Add
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setShowCustomFacility(false)
                                          setCustomFacility('')
                                        }}
                                        className="px-3 py-2 bg-gray-400 text-white text-sm rounded-md hover:bg-gray-500 transition-colors"
                                      >
                                        <X className="w-4 h-4" />
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          <ErrorMessage name="facilities" component="div" className="text-red-600 text-sm mt-1" />
                        </div>
                      )
                    }}
                  </FieldArray>

                  <FieldArray name="rules">
                    {({ push, remove }) => {
                      const commonRules = [
                        'No smoking',
                        'No pets',
                        'No alcohol',
                        'No loud music after 10 PM',
                        'Visitors allowed till 8 PM',
                        'No overnight guests',
                        'Keep common areas clean',
                        'Respect other residents',
                        'No illegal activities',
                        'Maintain cleanliness',
                        'No cooking in rooms',
                        'Follow curfew timings'
                      ]

                      return (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Rules (Optional)</label>
                          
                          {/* Selected Rules */}
                          {values.rules.length > 0 && values.rules.some(r => r.trim()) && (
                            <div className="flex flex-wrap gap-2 mb-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                              {values.rules.map((rule, index) => 
                                rule.trim() && (
                                  <span 
                                    key={index}
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-orange-600 text-white text-sm rounded-full"
                                  >
                                    {rule}
                                    <button
                                      type="button"
                                      onClick={() => remove(index)}
                                      className="hover:bg-orange-700 rounded-full p-0.5 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                )
                              )}
                            </div>
                          )}

                          {/* Dropdown Menu */}
                          <div className="relative flex-1 mb-2" ref={rulesDropdownRef}>
                            <button
                              type="button"
                              onClick={() => setShowRulesDropdown(!showRulesDropdown)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between hover:bg-gray-50 transition-colors"
                            >
                              <span className="text-gray-700">Select rules...</span>
                              <ChevronDown className={`w-4 h-4 transition-transform ${showRulesDropdown ? 'rotate-180' : ''}`} />
                            </button>
                            
                            {showRulesDropdown && (
                              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                {commonRules
                                  .filter(r => !values.rules.includes(r))
                                  .map((rule) => (
                                    <label
                                      key={rule}
                                      className="flex items-center px-3 py-2 hover:bg-orange-50 cursor-pointer transition-colors border-b border-gray-100"
                                    >
                                      <input
                                        type="checkbox"
                                        onChange={(e) => {
                                          if (e.target.checked) {
                                            push(rule)
                                          }
                                        }}
                                        className="mr-2 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                                      />
                                      <span className="text-sm text-gray-700">{rule}</span>
                                    </label>
                                  ))}
                                {commonRules.filter(r => !values.rules.includes(r)).length === 0 && (
                                  <div className="px-3 py-2 text-sm text-gray-500 border-b border-gray-100">All rules selected</div>
                                )}
                                
                                {/* Add Custom Option */}
                                {!showCustomRule ? (
                                  <button
                                    type="button"
                                    onClick={() => setShowCustomRule(true)}
                                    className="w-full flex items-center px-3 py-2 hover:bg-green-50 cursor-pointer transition-colors text-green-600 font-medium"
                                  >
                                    <X className="w-4 h-4 rotate-45 mr-2" />
                                    <span className="text-sm">Add Custom Rule</span>
                                  </button>
                                ) : (
                                  <div className="p-3 bg-green-50 border-t border-green-200">
                                    <div className="flex gap-2">
                                      <input
                                        type="text"
                                        value={customRule}
                                        onChange={(e) => setCustomRule(e.target.value)}
                                        placeholder="Enter custom rule..."
                                        className="flex-1 px-3 py-2 text-sm border border-green-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        onKeyPress={(e) => {
                                          if (e.key === 'Enter') {
                                            e.preventDefault()
                                            if (customRule.trim() && !values.rules.includes(customRule.trim())) {
                                              push(customRule.trim())
                                              setCustomRule('')
                                              setShowCustomRule(false)
                                            }
                                          }
                                        }}
                                        autoFocus
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (customRule.trim() && !values.rules.includes(customRule.trim())) {
                                            push(customRule.trim())
                                            setCustomRule('')
                                            setShowCustomRule(false)
                                          }
                                        }}
                                        className="px-3 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                                      >
                                        Add
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setShowCustomRule(false)
                                          setCustomRule('')
                                        }}
                                        className="px-3 py-2 bg-gray-400 text-white text-sm rounded-md hover:bg-gray-500 transition-colors"
                                      >
                                        <X className="w-4 h-4" />
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    }}
                  </FieldArray>

                  <div className="flex gap-4">
                    <button type="submit" disabled={isSubmitting || updateHostel.isPending} className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 disabled:opacity-50">
                      {updateHostel.isPending ? 'Updating...' : 'Update Hostel'}
                    </button>
                    <Link to="/owner/hostels" className="flex-1 bg-gray-600 text-white py-2 rounded-md hover:bg-gray-700 text-center">
                      Cancel
                    </Link>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </main>
    </div>
  )
}

export default EditHostel
