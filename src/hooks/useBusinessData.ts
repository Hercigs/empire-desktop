import { useState, useEffect } from 'react'
import { dummyBusinesses, dummyTransactions } from '../lib/dummyData'
import type { Business, Transaction } from '../types'

export const useBusinessData = () => {
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading from database
    setTimeout(() => {
      setBusinesses(dummyBusinesses)
      setTransactions(dummyTransactions)
      setLoading(false)
    }, 1000)
  }, [])

  const addBusiness = (business: Omit<Business, 'id' | 'createdAt'>) => {
    const newBusiness: Business = {
      ...business,
      id: Math.random().toString(36).substr(2, 9),
      revenue: 0,
      status: 'active',
      createdAt: new Date().toISOString()
    }
    setBusinesses([...businesses, newBusiness])
    return newBusiness
  }

  const deleteBusiness = (id: string) => {
    setBusinesses(businesses.filter(b => b.id !== id))
  }

  const getBusinessById = (id: string) => {
    return businesses.find(b => b.id === id)
  }

  const getTransactionsByBusinessId = (businessId: string) => {
    return transactions.filter(t => t.businessId === businessId)
  }

  return {
    businesses,
    transactions,
    loading,
    addBusiness,
    deleteBusiness,
    getBusinessById,
    getTransactionsByBusinessId
  }
}