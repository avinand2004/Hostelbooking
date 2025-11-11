import * as Yup from 'yup'

export const loginSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
})

export const registerSchema = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required'),
  role: Yup.string()
    .oneOf(['student', 'owner'], 'Invalid role')
    .required('Role is required'),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  address: Yup.string(),
})

export const hostelSchema = Yup.object({
  name: Yup.string()
    .min(3, 'Name must be at least 3 characters')
    .required('Hostel name is required'),
  city: Yup.string()
    .required('City is required'),
  address: Yup.string()
    .min(10, 'Address must be at least 10 characters')
    .required('Address is required'),
  advanceAmount: Yup.number()
    .min(0, 'Advance amount cannot be negative')
    .required('Advance amount is required'),
  genderType: Yup.string()
    .oneOf(['male', 'female', 'co-ed'], 'Invalid gender type')
    .required('Gender type is required'),
  description: Yup.string()
    .min(20, 'Description must be at least 20 characters'),
  roomTypePricing: Yup.object()
    .test('at-least-one-room', 'At least one room type is required', (value) => {
      return value && Object.keys(value).length > 0
    })
    .test('all-rooms-have-price', 'All room types must have a price', (value) => {
      if (!value) return false
      return Object.values(value).every(room => {
        if (typeof room === 'object') {
          return room.price && room.price.toString().trim() !== ''
        }
        return room && room.toString().trim() !== ''
      })
    })
    .test('all-rooms-have-total', 'All room types must have total rooms', (value) => {
      if (!value) return false
      return Object.values(value).every(room => {
        if (typeof room === 'object') {
          return room.totalRooms && room.totalRooms.toString().trim() !== ''
        }
        return true
      })
    })
    .test('all-rooms-have-available', 'All room types must have available rooms', (value) => {
      if (!value) return false
      return Object.values(value).every(room => {
        if (typeof room === 'object') {
          return room.availableRooms && room.availableRooms.toString().trim() !== ''
        }
        return true
      })
    })
    .test('available-not-exceed-total', 'Available rooms cannot exceed total rooms', (value) => {
      if (!value) return false
      return Object.values(value).every(room => {
        if (typeof room === 'object' && room.totalRooms && room.availableRooms) {
          return parseInt(room.availableRooms) <= parseInt(room.totalRooms)
        }
        return true
      })
    }),
  facilities: Yup.array()
    .of(Yup.string())
    .min(1, 'At least one facility is required'),
  rules: Yup.array()
    .of(Yup.string()),
})

export const bookingSchema = Yup.object({
  checkIn: Yup.date()
    .min(new Date(), 'Check-in date must be in the future')
    .required('Check-in date is required'),
  checkOut: Yup.date()
    .min(Yup.ref('checkIn'), 'Check-out date must be after check-in date')
    .required('Check-out date is required'),
  duration: Yup.number()
    .positive('Duration must be positive')
    .integer('Duration must be an integer')
    .min(1, 'Duration must be at least 1 month')
    .max(12, 'Duration cannot exceed 12 months')
    .required('Duration is required'),
  roomType: Yup.string()
    .required('Room type is required'),
  notes: Yup.string(),
})

export const profileSchema = Yup.object({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  address: Yup.string(),
})
