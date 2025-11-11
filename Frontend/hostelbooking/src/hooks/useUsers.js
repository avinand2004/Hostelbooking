import { useState, useCallback } from 'react'
import { userService } from '../api/services/userService'

export const useUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch all users
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await userService.getAllUsers()
      setUsers(data)
      return data
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch users'
      setError(message)
      console.error(message, err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Get user by ID
  const getUserById = useCallback(async (userId) => {
    try {
      setLoading(true)
      setError(null)
      const data = await userService.getUserById(userId)
      return data
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch user'
      setError(message)
      console.error(message, err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Update user
  const updateUser = useCallback(async (userId, userData) => {
    try {
      setLoading(true)
      setError(null)
      const data = await userService.updateUser(userId, userData)
      
      // Update local state
      setUsers(prevUsers => 
        prevUsers.map(user => user._id === userId ? data : user)
      )
      
      console.log('User updated successfully')
      return data
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update user'
      setError(message)
      console.error(message, err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Delete user
  const deleteUser = useCallback(async (userId) => {
    try {
      setLoading(true)
      setError(null)
      await userService.deleteUser(userId)
      
      // Update local state
      setUsers(prevUsers => prevUsers.filter(user => user._id !== userId))
      
      console.log('User deleted successfully')
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete user'
      setError(message)
      console.error(message, err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Update profile image
  const updateProfileImage = useCallback(async (imageData) => {
    try {
      setLoading(true)
      setError(null)
      const data = await userService.updateProfileImage(imageData)
      console.log('Profile image updated successfully')
      return data
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update profile image'
      setError(message)
      console.error(message, err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Change password
  const changePassword = useCallback(async (passwordData) => {
    try {
      setLoading(true)
      setError(null)
      await userService.changePassword(passwordData)
      console.log('Password changed successfully')
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to change password'
      setError(message)
      console.error(message, err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    users,
    loading,
    error,
    fetchUsers,
    getUserById,
    updateUser,
    deleteUser,
    updateProfileImage,
    changePassword
  }
}
