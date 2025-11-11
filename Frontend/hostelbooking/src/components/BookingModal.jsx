import React, { useEffect } from 'react'
import { X, Calendar, Sparkles } from 'lucide-react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import { bookingSchema } from '../utils/validationSchemas'
import PropTypes from 'prop-types'

const BookingModal = ({ isOpen, onClose, hostel, onSubmit, isLoading }) => {
  if (!isOpen) return null

  // Calculate check-out date based on check-in and duration
  const calculateCheckOutDate = (checkInDate, durationMonths) => {
    if (!checkInDate || !durationMonths) return ''
    
    const checkIn = new Date(checkInDate)
    const checkOut = new Date(checkIn)
    checkOut.setMonth(checkOut.getMonth() + parseInt(durationMonths))
    
    return checkOut.toISOString().split('T')[0]
  }

  // Auto-generate special requests
  const generateNotes = () => {
    const specialRequests = [
      'Please provide a ground floor room if available.',
      'I prefer a quiet room away from common areas.',
      'Need a room with good natural lighting and ventilation.',
      'Requesting a room near the washroom facilities.',
      'Would appreciate a room with a study table and chair.',
      'Please ensure the room has a working fan/AC.',
      'I would like a room with minimal noise disturbance.',
      'Prefer a room with a window view if possible.'
    ]
    
    // Randomly select 2-3 special requests
    const numberOfRequests = Math.floor(Math.random() * 2) + 2 // 2 or 3 requests
    const shuffled = specialRequests.sort(() => 0.5 - Math.random())
    const selectedRequests = shuffled.slice(0, numberOfRequests)
    
    return selectedRequests.join(' ')
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 py-6">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="relative bg-white rounded-lg shadow-xl max-w-lg w-full z-10">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">Book This Hostel</h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-500 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <Formik
              initialValues={{
                checkIn: new Date().toISOString().split('T')[0], // Set today's date as default
                checkOut: '',
                duration: 1,
                roomType: hostel.roomTypePricing ? Object.keys(hostel.roomTypePricing)[0] : 'single',
                notes: '',
              }}
              validationSchema={bookingSchema}
              onSubmit={(values, { setSubmitting, setFieldError }) => {
                // Validate room availability before submission
                const selectedRoomData = hostel.roomTypePricing?.[values.roomType]
                const availableRooms = selectedRoomData?.availableRooms || hostel.availableRooms || 0
                
                if (availableRooms <= 0) {
                  setFieldError('roomType', 'Selected room type is not available')
                  setSubmitting(false)
                  return
                }
                
                // Call the original onSubmit function
                onSubmit(values)
              }}
            >
              {({ values, setFieldValue }) => {
                // Auto-calculate checkout date when checkin or duration changes
                useEffect(() => {
                  if (values.checkIn && values.duration) {
                    const checkOutDate = calculateCheckOutDate(values.checkIn, values.duration)
                    setFieldValue('checkOut', checkOutDate)
                  }
                }, [values.checkIn, values.duration, setFieldValue])

                return (
                  <Form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Check-in Date
                        </label>
                        <Field name="checkIn">
                          {({ field, form }) => {
                            const [dates, setDates] = React.useState([])
                            const selectedDate = field.value ? new Date(field.value) : null
                            
                            // Function to generate 7-day sequence from today
                            const generateDates = (startDate) => {
                              const newDates = []
                              for (let i = 0; i < 7; i++) {
                                const date = new Date(startDate)
                                date.setDate(startDate.getDate() + i)
                                newDates.push(date)
                              }
                              return newDates
                            }
                            
                            // Initialize when component mounts
                            React.useEffect(() => {
                              const today = new Date()
                              setDates(generateDates(today))
                            }, [])
                            
                            // Update automatically when the date changes (next day)
                            React.useEffect(() => {
                              const checkMidnight = setInterval(() => {
                                const today = new Date()
                                const firstDate = dates[0]
                                
                                // If current day is after the first date → shift window
                                if (firstDate && today.getDate() !== firstDate.getDate()) {
                                  setDates(generateDates(today))
                                }
                              }, 60 * 1000) // checks every minute
                              
                              return () => clearInterval(checkMidnight)
                            }, [dates])
                            
                            return (
                              <div>
                                <div className="text-xs text-gray-500 mb-2 font-medium">
                                  Available Check-in Dates (7-day moving window)
                                </div>
                                <div className="relative">
                                  <div className="flex gap-2 overflow-x-auto p-2 scrollbar-hide">
                                    {dates.map((date, index) => {
                                      const isSelected = selectedDate && 
                                        date.getDate() === selectedDate.getDate() && 
                                        date.getMonth() === selectedDate.getMonth() && 
                                        date.getFullYear() === selectedDate.getFullYear()
                                      const isToday = date.toDateString() === new Date().toDateString()
                                      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' })
                                      
                                      return (
                                        <button
                                          key={index}
                                          type="button"
                                          onClick={() => {
                                            form.setFieldValue('checkIn', date.toISOString().split('T')[0])
                                          }}
                                          className={`
                                            flex-shrink-0 w-12 h-12 rounded-lg flex flex-col items-center justify-center text-xs font-medium transition-all border
                                            ${isSelected 
                                              ? 'bg-blue-600 text-white shadow-lg scale-105 border-blue-600' 
                                              : isToday
                                              ? 'bg-blue-100 text-blue-700 border-blue-400 hover:bg-blue-200'
                                              : 'bg-white text-gray-700 hover:bg-blue-50 border-gray-300 hover:border-blue-300'
                                            }
                                          `}
                                        >
                                          <span className="text-xs">{dayName}</span>
                                          <span className="text-sm font-bold">{date.getDate()}</span>
                                          {isToday && (
                                            <span className="text-xs text-green-600">Today</span>
                                          )}
                                        </button>
                                      )
                                    })}
                                  </div>
                                  {/* Fade effect on right edge */}
                                  <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
                                </div>
                                
                                {/* Info about moving window */}
                                <div className="mt-2 text-xs text-gray-500 bg-blue-50 p-2 rounded">
                                  <span className="font-medium">Smart Window:</span> This 7-day window automatically updates daily, 
                                  always showing the next 7 available days starting from today.
                                </div>
                              </div>
                            )
                          }}
                        </Field>
                        <ErrorMessage
                          name="checkIn"
                          component="div"
                          className="text-red-600 text-sm mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Duration (months)
                        </label>
                        <Field name="duration">
                          {({ field, form }) => {
                            const currentDuration = field.value || 1
                            
                            const handleDecrease = () => {
                              if (currentDuration > 1) {
                                form.setFieldValue('duration', currentDuration - 1)
                              }
                            }
                            
                            const handleIncrease = () => {
                              if (currentDuration < 12) {
                                form.setFieldValue('duration', currentDuration + 1)
                              }
                            }
                            
                            return (
                              <div className="flex items-center justify-center gap-4 p-2">
                                {/* Decrease Button */}
                                <button
                                  type="button"
                                  onClick={handleDecrease}
                                  disabled={currentDuration <= 1}
                                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all bg-white text-gray-700 hover:bg-red-50 border border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                  −
                                </button>
                                
                                {/* Duration Display Circle */}
                                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-green-600 text-white shadow-lg">
                                  <span className="text-3xl font-bold">{currentDuration}</span>
                                </div>
                                
                                {/* Increase Button */}
                                <button
                                  type="button"
                                  onClick={handleIncrease}
                                  disabled={currentDuration >= 12}
                                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all bg-white text-gray-700 hover:bg-green-50 border border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                  +
                                </button>
                              </div>
                            )
                          }}
                        </Field>
                        <ErrorMessage
                          name="duration"
                          component="div"
                          className="text-red-600 text-sm mt-1"
                        />
                      </div>
                    </div>

                    {/* Room Type Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Room Type
                      </label>
                      <Field name="roomType">
                        {({ field, form }) => {
                          // Get available room types from hostel data
                          const availableRoomTypes = hostel.roomTypePricing ? Object.keys(hostel.roomTypePricing) : []
                          
                          // Room type icons mapping
                          const roomTypeIcons = {
                            'single': '👤',
                            'double': '👥', 
                            'triple': '👨‍👩‍👦',
                            'quad': '👨‍👩‍👧‍👦',
                            'dormitory': '🏠',
                            'other': '🏠'
                          }
                          
                          // If no room types available, show default options
                          const roomTypesToShow = availableRoomTypes.length > 0 ? availableRoomTypes : ['single', 'double', 'triple', 'quad']
                          
                          return (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                              {roomTypesToShow.map(roomType => {
                                const isSelected = field.value === roomType
                                const roomData = hostel.roomTypePricing?.[roomType]
                                const price = roomData?.price || hostel.price || 0
                                const availableRooms = roomData?.availableRooms || hostel.availableRooms || 0
                                const isAvailable = availableRooms > 0
                                
                                return (
                                  <button
                                    key={roomType}
                                    type="button"
                                    onClick={() => form.setFieldValue('roomType', roomType)}
                                    disabled={!isAvailable}
                                    className={`
                                      p-3 rounded-lg border-2 transition-all text-center relative
                                      ${!isAvailable 
                                        ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                                        : isSelected 
                                        ? 'border-blue-600 bg-blue-50 shadow-md' 
                                        : 'border-gray-300 bg-white hover:border-blue-300 hover:bg-blue-50'
                                      }
                                    `}
                                  >
                                    <div className="text-2xl mb-1">
                                      {roomTypeIcons[roomType] || '🏠'}
                                    </div>
                                    <div className={`text-sm font-medium capitalize ${
                                      !isAvailable 
                                        ? 'text-gray-400'
                                        : isSelected ? 'text-blue-700' : 'text-gray-700'
                                    }`}>
                                      {roomType}
                                    </div>
                                    <div className={`text-xs ${
                                      !isAvailable 
                                        ? 'text-gray-400'
                                        : isSelected ? 'text-blue-600' : 'text-gray-500'
                                    }`}>
                                      ₹{price.toLocaleString()}/mo
                                    </div>
                                    {!isAvailable && (
                                      <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-xs font-semibold text-red-500 bg-white px-2 py-1 rounded">
                                          Full
                                        </span>
                                      </div>
                                    )}
                                  </button>
                                )
                              })}
                            </div>
                          )
                        }}
                      </Field>
                      <ErrorMessage
                        name="roomType"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>

                    {/* Check-in and Check-out Date Display */}
                    {values.checkIn && (
                      <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center justify-between gap-4">
                          {/* Check-in Date */}
                          <div className="flex items-center gap-2 text-blue-800">
                            <Calendar className="w-5 h-5" />
                            <div>
                              <p className="text-xs font-medium">Check-in</p>
                              <p className="text-base font-bold">
                                {(() => {
                                  const checkInDate = new Date(values.checkIn)
                                  const weekday = checkInDate.toLocaleDateString('en-US', { weekday: 'short' })
                                  const day = checkInDate.getDate()
                                  const month = checkInDate.toLocaleDateString('en-US', { month: 'long' })
                                  const year = checkInDate.getFullYear()
                                  return `${weekday}, ${day} ${month} ${year}`
                                })()}
                              </p>
                            </div>
                          </div>

                          {/* Arrow */}
                          {values.duration && (
                            <div className="text-gray-400">→</div>
                          )}

                          {/* Check-out Date */}
                          {values.duration && (
                            <div className="flex items-center gap-2 text-green-800">
                              <Calendar className="w-5 h-5" />
                              <div>
                                <p className="text-xs font-medium">Check-out</p>
                                <p className="text-base font-bold">
                                  {(() => {
                                    const checkOutDate = new Date(calculateCheckOutDate(values.checkIn, values.duration))
                                    const weekday = checkOutDate.toLocaleDateString('en-US', { weekday: 'short' })
                                    const day = checkOutDate.getDate()
                                    const month = checkOutDate.toLocaleDateString('en-US', { month: 'long' })
                                    const year = checkOutDate.getFullYear()
                                    return `${weekday}, ${day} ${month} ${year}`
                                  })()}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-sm font-medium text-gray-700">
                          Notes (Optional)
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            const autoNotes = generateNotes()
                            setFieldValue('notes', autoNotes)
                          }}
                          className="flex items-center gap-1 px-2 py-1 text-xs text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-md transition-colors"
                        >
                          <Sparkles className="w-3 h-3" />
                          Generate Requests
                        </button>
                      </div>
                      <Field
                        as="textarea"
                        name="notes"
                        rows="3"
                        placeholder="Any special requests or requirements... (or click Auto-generate)"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Click "Generate Requests" for sample special requests
                      </p>
                    </div>

                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                      {(() => {
                        // Get current room type price
                        const selectedRoomData = hostel.roomTypePricing?.[values.roomType]
                        const currentPrice = Number(selectedRoomData?.price || hostel.price || 0)
                        const advanceAmount = Number(hostel.advanceAmount || 0)
                        const duration = Number(values.duration || 1)
                        const totalRent = currentPrice * duration
                        const totalAmount = advanceAmount + totalRent
                        
                        return (
                          <>
                            <div className="space-y-2 mb-3">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Room Type</span>
                                <span className="font-semibold text-gray-900 capitalize">{values.roomType}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Advance Amount</span>
                                <span className="font-semibold text-gray-900">₹{advanceAmount.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Monthly Rent × {duration}</span>
                                <span className="font-semibold text-gray-900">₹{totalRent.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="border-t border-blue-300 pt-2 mb-3">
                              <div className="flex justify-between items-center">
                                <span className="text-gray-700 font-medium">Total Amount:</span>
                                <span className="text-2xl font-bold text-blue-600">
                                  ₹{totalAmount.toLocaleString()}
                                </span>
                              </div>
                            </div>
                            
                            {/* Payment Breakdown */}
                            <div className="border-t border-blue-300 pt-3">
                              <p className="text-xs font-semibold text-gray-700 mb-2">Payment Schedule:</p>
                              <div className="space-y-1.5 max-h-32 overflow-y-auto">
                                {duration === 1 ? (
                                  // Single month booking - only one payment
                                  <div className="flex justify-between text-xs bg-white bg-opacity-60 px-2 py-1.5 rounded">
                                    <span className="text-gray-700">
                                      <span className="font-semibold">Full Payment:</span> Advance + Month 1
                                    </span>
                                    <span className="font-semibold text-blue-700">
                                      ₹{(advanceAmount + currentPrice).toLocaleString()}
                                    </span>
                                  </div>
                                ) : (
                                  // Multiple months booking
                                  <>
                                    {/* First Payment */}
                                    <div className="flex justify-between text-xs bg-white bg-opacity-60 px-2 py-1.5 rounded">
                                      <span className="text-gray-700">
                                        <span className="font-semibold">1st Payment:</span> Advance + Month 1
                                      </span>
                                      <span className="font-semibold text-blue-700">
                                        ₹{(advanceAmount + currentPrice).toLocaleString()}
                                      </span>
                                    </div>
                                    
                                    {/* Subsequent Monthly Payments */}
                                    {Array.from({ length: duration - 1 }, (_, i) => {
                                      const monthNumber = i + 2
                                      const isLastPayment = monthNumber === duration
                                      
                                      // Helper function for ordinal numbers
                                      const getOrdinal = (num) => {
                                        const suffix = ['th', 'st', 'nd', 'rd']
                                        const v = num % 100
                                        return num + (suffix[(v - 20) % 10] || suffix[v] || suffix[0])
                                      }
                                      
                                      return (
                                        <div key={monthNumber} className="flex justify-between text-xs bg-white bg-opacity-40 px-2 py-1.5 rounded">
                                          <span className="text-gray-600">
                                            <span className="font-semibold">
                                              {isLastPayment ? 'Final Payment:' : `${getOrdinal(monthNumber)} Payment:`}
                                            </span> Month {monthNumber}
                                          </span>
                                          <span className="font-semibold text-gray-700">
                                            ₹{currentPrice.toLocaleString()}
                                          </span>
                                        </div>
                                      )
                                    })}
                                  </>
                                )}
                              </div>
                              
                              {/* Payment Summary */}
                              <div className="mt-3 pt-2 border-t border-blue-200">
                                <div className="text-xs text-gray-600">
                                  <span className="font-semibold">Payment Summary:</span> 
                                  {duration === 1 
                                    ? ' Single payment of advance + 1 month rent'
                                    : ` ${duration} payments total (1st includes advance)`
                                  }
                                </div>
                              </div>
                            </div>
                          </>
                        )
                      })()}
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isLoading || !values.checkIn || !values.roomType}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        {isLoading ? 'Processing...' : 'Confirm Booking'}
                      </button>
                    </div>
                  </Form>
                )
              }}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  )
}

BookingModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  hostel: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
}

export default BookingModal
