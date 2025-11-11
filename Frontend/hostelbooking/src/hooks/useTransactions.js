import { useState } from 'react'
import { transactionService } from '../api/services/transactionService'

export const useTransactions = () => {
  const [loading, setLoading] = useState(false)
  const [transactions, setTransactions] = useState([])
  const [transaction, setTransaction] = useState(null)

  const createTransaction = async (transactionData) => {
    try {
      setLoading(true)
      const data = await transactionService.createTransaction(transactionData)
      return data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create transaction'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const verifyTransaction = async (transactionId, verificationData) => {
    try {
      setLoading(true)
      const data = await transactionService.verifyTransaction(transactionId, verificationData)
      return data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to verify payment'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const getMyTransactions = async () => {
    try {
      setLoading(true)
      const data = await transactionService.getMyTransactions()
      setTransactions(data)
      return data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch transactions'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const getTransactionById = async (transactionId) => {
    try {
      setLoading(true)
      const data = await transactionService.getTransactionById(transactionId)
      setTransaction(data)
      return data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch transaction'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const getTransactionsByBooking = async (bookingId) => {
    try {
      setLoading(true)
      const data = await transactionService.getTransactionsByBooking(bookingId)
      setTransactions(data)
      return data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch booking transactions'
      console.error(message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    transactions,
    transaction,
    createTransaction,
    verifyTransaction,
    getMyTransactions,
    getTransactionById,
    getTransactionsByBooking
  }
}
