import { useMutation, useQuery } from '@tanstack/react-query'
import { paymentService } from '../api/services/paymentService'

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: paymentService.createOrder,
  })
}

export const useVerifyPayment = () => {
  return useMutation({
    mutationFn: paymentService.verifyPayment,
  })
}

export const usePaymentDetails = (bookingId) => {
  return useQuery({
    queryKey: ['paymentDetails', bookingId],
    queryFn: () => paymentService.getPaymentDetails(bookingId),
    enabled: !!bookingId,
  })
}
