export interface Business {
  id: string
  name: string
  category: string
  description?: string
  logo?: string | null
  address?: string
  phone?: string
  email?: string
  revenue: number
  revenueTrend?: string
  transactions?: number
  lowStock?: number
  status: 'active' | 'inactive' | 'archived'
  createdAt?: string
  updatedAt?: string
}

export interface Transaction {
  id: string
  businessId: string
  amount: number
  type: 'income' | 'expense'
  date: string
  description?: string
  category?: string
}

export interface Product {
  id: string
  businessId: string
  name: string
  sku: string
  price: number
  stock: number
  minStock?: number
  category?: string
  image?: string
}

export interface Customer {
  id: string
  name: string
  email?: string
  phone?: string
  totalTransactions: number
  totalSpent: number
  createdAt: string
}