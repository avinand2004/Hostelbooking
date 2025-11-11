import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { hostelService } from '../api/services/hostelService'

export const useHostels = (filters) => {
  return useQuery({
    queryKey: ['hostels', filters],
    queryFn: () => hostelService.getHostels(filters),
  })
}

export const useHostel = (id) => {
  return useQuery({
    queryKey: ['hostel', id],
    queryFn: () => hostelService.getHostelById(id),
    enabled: !!id,
  })
}

export const useCities = () => {
  return useQuery({
    queryKey: ['cities'],
    queryFn: hostelService.getCities,
  })
}

export const useMyHostels = () => {
  return useQuery({
    queryKey: ['myHostels'],
    queryFn: hostelService.getMyHostels,
  })
}

export const useCreateHostel = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: hostelService.createHostel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myHostels'] })
      queryClient.invalidateQueries({ queryKey: ['hostels'] })
    },
  })
}

export const useUpdateHostel = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: hostelService.updateHostel,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['hostel', variables.id] })
      queryClient.invalidateQueries({ queryKey: ['myHostels'] })
      queryClient.invalidateQueries({ queryKey: ['hostels'] })
    },
  })
}

export const useDeleteHostel = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: hostelService.deleteHostel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myHostels'] })
      queryClient.invalidateQueries({ queryKey: ['hostels'] })
    },
  })
}
