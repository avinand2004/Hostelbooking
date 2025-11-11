import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { bookingService } from '../api/services/bookingService'

export const useMyBookings = () => {
  return useQuery({
    queryKey: ['myBookings'],
    queryFn: bookingService.getMyBookings,
  })
}

export const useOwnerBookings = () => {
  return useQuery({
    queryKey: ['ownerBookings'],
    queryFn: bookingService.getOwnerBookings,
  })
}

export const useAllBookings = () => {
  return useQuery({
    queryKey: ['allBookings'],
    queryFn: bookingService.getAllBookings,
  })
}

export const useBooking = (id) => {
  return useQuery({
    queryKey: ['booking', id],
    queryFn: () => bookingService.getBookingById(id),
    enabled: !!id,
  })
}

export const useBookingStats = () => {
  return useQuery({
    queryKey: ['bookingStats'],
    queryFn: bookingService.getBookingStats,
  })
}

export const useCreateBooking = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: bookingService.createBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myBookings'] })
      queryClient.invalidateQueries({ queryKey: ['hostels'] })
    },
  })
}

export const useUpdateBookingStatus = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: bookingService.updateBookingStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ownerBookings'] })
      queryClient.invalidateQueries({ queryKey: ['allBookings'] })
      queryClient.invalidateQueries({ queryKey: ['bookingStats'] })
    },
  })
}

export const useCancelBooking = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: bookingService.cancelBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myBookings'] })
      queryClient.invalidateQueries({ queryKey: ['ownerBookings'] })
      queryClient.invalidateQueries({ queryKey: ['hostels'] })
    },
  })
}
