import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { authService } from '../api/services/authService'
import { setCredentials, logout as logoutAction } from '../store/slices/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      dispatch(setCredentials(data))
      
      // Check verification status for non-admin users
      if (data.role !== 'admin') {
        if (data.verificationStatus !== 'approved') {
          navigate('/verification-pending')
          return
        }
      }
      
      // Navigate to role-specific dashboard
      navigate(`/${data.role}`)
    },
  })

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      dispatch(setCredentials(data))
      
      // After registration, redirect to verification page for non-admin users
      if (data.role !== 'admin') {
        navigate('/verification-pending')
      } else {
        navigate(`/${data.role}`)
      }
    },
  })

  const updateProfileMutation = useMutation({
    mutationFn: authService.updateProfile,
    onSuccess: (data) => {
      dispatch(setCredentials(data))
      queryClient.invalidateQueries({ queryKey: ['profile'] })
    },
  })

  const logout = () => {
    dispatch(logoutAction())
    queryClient.clear()
    navigate('/login')
  }

  return {
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    updateProfile: updateProfileMutation.mutate,
    logout,
    isLoginLoading: loginMutation.isPending,
    isRegisterLoading: registerMutation.isPending,
    loginError: loginMutation.error,
    registerError: registerMutation.error,
  }
}
