import { X, Image as ImageIcon, ChevronDown, Sparkles, Building2, MapPin, Users, DollarSign, FileText, Home, CheckCircle2, AlertCircle } from 'lucide-react'
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik'
import { hostelSchema } from '../utils/validationSchemas'
import PropTypes from 'prop-types'
import { useState, useRef, useEffect } from 'react'
import ImageUploadModal from './ImageUploadModal'

const CreateHostelModal = ({ isOpen, onClose, onSubmit, isLoading }) => {
  const [showCustomFacility, setShowCustomFacility] = useState(false)
  const [customFacility, setCustomFacility] = useState('')
  const [showCustomRule, setShowCustomRule] = useState(false)
  const [customRule, setCustomRule] = useState('')
  const [showImageUpload, setShowImageUpload] = useState(false)
  const [uploadedImages, setUploadedImages] = useState([])
  const [showFacilitiesDropdown, setShowFacilitiesDropdown] = useState(false)
  const [showRulesDropdown, setShowRulesDropdown] = useState(false)
  const [showCityDropdown, setShowCityDropdown] = useState(false)
  const [showCustomCity, setShowCustomCity] = useState(false)
  const [customCity, setCustomCity] = useState('')
  const [showRoomTypeDropdown, setShowRoomTypeDropdown] = useState(false)
  const [showCustomRoomType, setShowCustomRoomType] = useState(false)
  const [customRoomType, setCustomRoomType] = useState('')
  const [showPriceDropdown, setShowPriceDropdown] = useState(false)
  const [customPrice, setCustomPrice] = useState('')
  const [roomImages, setRoomImages] = useState({}) // Store images per room type
  const [currentRoomTypeForImage, setCurrentRoomTypeForImage] = useState(null)
  
  const facilitiesDropdownRef = useRef(null)
  const rulesDropdownRef = useRef(null)
  const cityDropdownRef = useRef(null)
  const roomTypeDropdownRef = useRef(null)
  const priceDropdownRef = useRef(null)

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
      if (priceDropdownRef.current && !priceDropdownRef.current.contains(event.target)) {
        setShowPriceDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Auto-generate description based on hostel details
  const generateDescription = (values) => {
    const { name, city, genderType, roomTypePricing, facilities, rules } = values
    
    if (!name || !city) {
      return 'Please fill in hostel name and city first.'
    }

    const genderText = genderType === 'co-ed' ? 'co-ed' : genderType === 'male' ? 'boys' : 'girls'
    const facilitiesList = facilities.filter(f => f.trim()).slice(0, 5)
    const rulesList = rules.filter(r => r.trim()).slice(0, 3)
    const roomTypes = Object.keys(roomTypePricing).filter(rt => roomTypePricing[rt])
    
    let description = `Welcome to ${name}, a comfortable ${genderText} hostel located in ${city}.`
    
    if (roomTypes.length > 0) {
      const prices = roomTypes.map(rt => parseInt(roomTypePricing[rt])).filter(p => !isNaN(p))
      if (prices.length > 0) {
        const minPrice = Math.min(...prices)
        if (roomTypes.length === 1) {
          description += ` We offer ${roomTypes[0]} rooms at ₹${roomTypePricing[roomTypes[0]]} per month.`
        } else {
          description += ` We offer ${roomTypes.join(', ')} rooms with rates starting from ₹${minPrice} per month.`
        }
      }
    }
    
    if (facilitiesList.length > 0) {
      description += ` We provide excellent amenities including ${facilitiesList.join(', ')}.`
    }
    
    if (rulesList.length > 0) {
      description += ` We maintain a peaceful environment with rules like ${rulesList.join(', ')}.`
    }
    
    description += ' Perfect for students and working professionals looking for a safe and convenient stay.'
    
    return description
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen px-4 py-6">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-black/60 transition-opacity"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl max-w-2xl w-full z-10 max-h-[80vh] overflow-hidden border border-gray-200">
          {/* Header with Gradient */}
          <div className="sticky top-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 px-4 py-2.5 flex justify-between items-center z-10 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-white/20 backdrop-blur-sm rounded-lg">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-base font-bold text-white">Add New Property</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg transition-all"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="px-4 py-3 overflow-y-auto max-h-[calc(80vh-110px)] scrollbar-hide">
            <Formik
              initialValues={{
                name: '',
                city: '',
                address: '',
                advanceAmount: '',
                genderType: 'male',
                description: '',
                facilities: [''],
                rules: [''],
                images: [],
                roomTypePricing: {},
              }}
              validationSchema={hostelSchema}
              onSubmit={(values) => {
                // Auto-generate description if empty
                // Add room images to each room type
                const roomTypePricingWithImages = {}
                Object.keys(values.roomTypePricing).forEach(roomType => {
                  roomTypePricingWithImages[roomType] = {
                    ...values.roomTypePricing[roomType],
                    images: roomImages[roomType] || []
                  }
                })
                
                const finalValues = {
                  ...values,
                  description: values.description.trim() || generateDescription(values),
                  images: uploadedImages,
                  roomTypePricing: roomTypePricingWithImages
                }
                
                onSubmit(finalValues)
              }}
            >
              {({ values, setFieldValue, errors, touched }) => (
                <Form className="space-y-3">
                  {/* Basic Info Section */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 pb-1.5 border-b border-gray-200">
                      <div className="p-1 bg-gradient-to-br from-blue-500 to-purple-500 rounded">
                        <Home className="w-3.5 h-3.5 text-white" />
                      </div>
                      <h4 className="text-sm font-bold text-gray-800">Basic Information</h4>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Hostel Name</label>
                      <div className="relative">
                        <Building2 className="absolute left-2.5 top-2 text-gray-400 w-3.5 h-3.5" />
                        <Field 
                          name="name" 
                          placeholder="Enter hostel name"
                          className={`w-full pl-8 pr-3 py-1.5 border-2 rounded-lg text-sm transition-all focus:outline-none ${
                            errors.name && touched.name 
                              ? 'border-red-300 focus:border-red-500 bg-red-50' 
                              : 'border-gray-200 focus:border-purple-500 focus:bg-purple-50/30'
                          }`}
                        />
                        {!errors.name && touched.name && values.name && (
                          <CheckCircle2 className="absolute right-2.5 top-2 text-green-500 w-3.5 h-3.5" />
                        )}
                      </div>
                      <ErrorMessage name="name" component="div" className="text-red-600 text-xs mt-0.5 flex items-center gap-1">
                        {msg => <><AlertCircle className="w-2.5 h-2.5" />{msg}</>}
                      </ErrorMessage>
                    </div>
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
                                  
                                  {/* Add Custom Option */}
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
                      <Field 
                        as="select" 
                        name="genderType" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="co-ed">Co-ed</option>
                      </Field>
                      <ErrorMessage name="genderType" component="div" className="text-red-600 text-sm mt-1" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <Field 
                      as="textarea" 
                      name="address" 
                      rows="2" 
                      placeholder="Enter complete address"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                    />
                    <ErrorMessage name="address" component="div" className="text-red-600 text-sm mt-1" />
                  </div>

                  {/* Room Type & Pricing Section */}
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
                                  setFieldValue(`roomTypePricing.${roomType}`, '')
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
                                        setFieldValue(`roomTypePricing.${customRoomType.trim()}`, '')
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
                                      setFieldValue(`roomTypePricing.${customRoomType.trim()}`, '')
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
                      <div className="mt-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
                        <label className="block text-xs font-medium text-blue-900 mb-2">Room Details</label>
                        <div className="space-y-2">
                          {Object.keys(values.roomTypePricing).map((roomType) => {
                            // Initialize the room type data if it doesn't exist
                            if (typeof values.roomTypePricing[roomType] !== 'object') {
                              setFieldValue(`roomTypePricing.${roomType}`, { price: '', totalRooms: '', availableRooms: '' })
                            }
                            const roomData = typeof values.roomTypePricing[roomType] === 'object' 
                              ? values.roomTypePricing[roomType] 
                              : { price: values.roomTypePricing[roomType] || '', totalRooms: '', availableRooms: '' }
                            
                            return (
                              <div key={roomType} className="p-2 bg-white rounded border border-blue-300">
                                <label className="block text-xs font-semibold text-gray-800 mb-1.5">{roomType}</label>
                                <div className="grid grid-cols-3 gap-2 mb-2">
                                  <div>
                                    <label className="block text-[10px] text-gray-600 mb-0.5">Rent</label>
                                    <div className="relative">
                                      <span className="absolute left-1.5 top-1 text-gray-500 text-[10px]">₹</span>
                                      <input
                                        type="number"
                                        value={roomData.price || ''}
                                        onChange={(e) => setFieldValue(`roomTypePricing.${roomType}.price`, e.target.value)}
                                        placeholder="5000"
                                        className="w-full pl-4 pr-1 py-1 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                                      />
                                    </div>
                                  </div>
                                  <div>
                                    <label className="block text-[10px] text-gray-600 mb-0.5">Total</label>
                                    <input
                                      type="number"
                                      value={roomData.totalRooms || ''}
                                      onChange={(e) => setFieldValue(`roomTypePricing.${roomType}.totalRooms`, e.target.value)}
                                      placeholder="10"
                                      className="w-full px-1 py-1 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-[10px] text-gray-600 mb-0.5">Avail.</label>
                                    <input
                                      type="number"
                                      value={roomData.availableRooms || ''}
                                      onChange={(e) => setFieldValue(`roomTypePricing.${roomType}.availableRooms`, e.target.value)}
                                      placeholder="10"
                                      className="w-full px-1 py-1 border border-gray-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                                    />
                                  </div>
                                </div>
                                
                                {/* Room Images Section */}
                                <div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setCurrentRoomTypeForImage(roomType)
                                      setShowImageUpload(true)
                                    }}
                                    className="w-full px-2 py-1 border border-dashed border-gray-300 rounded hover:border-blue-500 transition-colors flex items-center justify-center gap-1 text-gray-600 hover:text-blue-600 text-[10px]"
                                  >
                                    <ImageIcon className="w-3 h-3" />
                                    <span>
                                      {roomImages[roomType]?.length > 0 
                                        ? `${roomImages[roomType].length} img` 
                                        : 'Add Images'}
                                    </span>
                                  </button>
                                  
                                  {/* Image Previews */}
                                  {roomImages[roomType]?.length > 0 && (
                                    <div className="mt-1 grid grid-cols-5 gap-0.5">
                                      {roomImages[roomType].slice(0, 5).map((img, index) => (
                                        <div key={index} className="relative aspect-square rounded overflow-hidden border border-gray-200">
                                          <img
                                            src={img.url}
                                            alt={`${roomType} ${index + 1}`}
                                            className="w-full h-full object-cover"
                                          />
                                        </div>
                                      ))}
                                      {roomImages[roomType].length > 5 && (
                                        <div className="aspect-square rounded bg-gray-100 flex items-center justify-center text-gray-500 text-[10px]">
                                          +{roomImages[roomType].length - 5}
                                        </div>
                                      )}
                                    </div>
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
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <button
                        type="button"
                        onClick={() => {
                          const autoDesc = generateDescription(values)
                          setFieldValue('description', autoDesc)
                        }}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-md transition-colors"
                      >
                        <Sparkles className="w-3 h-3" />
                        Auto-generate
                      </button>
                    </div>
                    <Field 
                      as="textarea" 
                      name="description" 
                      rows="3" 
                      placeholder="Describe your hostel... (or click Auto-generate)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                    />
                    <ErrorMessage name="description" component="div" className="text-red-600 text-sm mt-1" />
                    <p className="text-xs text-gray-500 mt-1">
                      Leave empty to auto-generate based on hostel details
                    </p>
                  </div>

                  {/* Image Upload Section */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 pb-1.5 border-b border-gray-200">
                      <div className="p-1 bg-gradient-to-br from-pink-500 to-rose-500 rounded">
                        <ImageIcon className="w-3.5 h-3.5 text-white" />
                      </div>
                      <h4 className="text-sm font-bold text-gray-800">Property Images</h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowImageUpload(true)}
                      className="w-full px-3 py-2 border-2 border-dashed border-purple-300 rounded-lg hover:border-purple-500 hover:bg-purple-50/50 transition-all flex items-center justify-center gap-2 text-gray-600 hover:text-purple-600 group"
                    >
                      <div className="p-1 bg-purple-100 group-hover:bg-purple-200 rounded transition-colors">
                        <ImageIcon className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-xs">
                          {uploadedImages.length > 0 
                            ? `${uploadedImages.length} image${uploadedImages.length !== 1 ? 's' : ''} selected` 
                            : 'Upload Images'}
                        </div>
                      </div>
                    </button>
                    
                    {/* Image Previews */}
                    {uploadedImages.length > 0 && (
                      <div className="grid grid-cols-5 gap-1.5">
                        {uploadedImages.slice(0, 5).map((img, index) => (
                          <div key={index} className="relative aspect-square rounded overflow-hidden border border-purple-200 shadow-sm group">
                            <img
                              src={img.url}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {index === 0 && (
                              <div className="absolute bottom-0.5 left-0.5 px-1 py-0.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] font-bold rounded">
                                1st
                              </div>
                            )}
                          </div>
                        ))}
                        {uploadedImages.length > 5 && (
                          <div className="aspect-square rounded bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-purple-600 text-xs font-bold border border-purple-200">
                            +{uploadedImages.length - 5}
                          </div>
                        )}
                      </div>
                    )}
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

                  <div className="sticky bottom-0 bg-gradient-to-r from-gray-50 to-gray-100 -mx-4 px-4 py-2.5 border-t border-gray-200 flex gap-2 mt-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 px-3 py-1.5 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold text-xs transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 px-3 py-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-lg font-bold text-xs shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden group"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-1.5">
                        {isLoading ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Creating...
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Create
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>

      {/* Image Upload Modal */}
      <ImageUploadModal
        isOpen={showImageUpload}
        onClose={() => {
          setShowImageUpload(false)
          setCurrentRoomTypeForImage(null)
        }}
        onImagesSelected={(images) => {
          if (currentRoomTypeForImage) {
            // Room-specific images
            setRoomImages(prev => ({
              ...prev,
              [currentRoomTypeForImage]: images
            }))
          } else {
            // Hostel images
            setUploadedImages(images)
          }
        }}
        existingImages={currentRoomTypeForImage ? (roomImages[currentRoomTypeForImage] || []) : uploadedImages}
      />
    </div>
  )
}

CreateHostelModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
}

export default CreateHostelModal
