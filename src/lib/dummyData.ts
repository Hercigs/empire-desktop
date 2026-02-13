import type { Business, Transaction, Product } from '../types'

export const dummyBusinesses: Business[] = [
  {
    id: '1',
    name: 'Restoran Nusantara',
    category: 'F&B',
    description: 'Restoran masakan Indonesia',
    address: 'Jl. Sudirman No. 123',
    phone: '021-555-1234',
    email: 'resto@empire.com',
    revenue: 21500000,
    revenueTrend: '+12%',
    transactions: 45,
    lowStock: 3,
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Toko Fashion Modern',
    category: 'Retail',
    description: 'Toko baju pria dan wanita',
    address: 'Jl. Gatot Subroto No. 45',
    phone: '021-555-5678',
    email: 'fashion@empire.com',
    revenue: 18900000,
    revenueTrend: '+8%',
    transactions: 32,
    lowStock: 1,
    status: 'active',
    createdAt: '2024-02-20'
  },
  {
    id: '3',
    name: 'Bengkel Motor Jaya',
    category: 'Otomotif',
    description: 'Servis dan spare part motor',
    address: 'Jl. Asia Afrika No. 78',
    phone: '021-555-9012',
    email: 'bengkel@empire.com',
    revenue: 12300000,
    revenueTrend: '-2%',
    transactions: 28,
    lowStock: 5,
    status: 'active',
    createdAt: '2024-03-10'
  }
]

export const dummyTransactions: Transaction[] = [
  {
    id: '1',
    businessId: '1',
    amount: 2500000,
    type: 'income',
    date: '2026-02-13T10:30:00',
    description: 'Penjualan makan siang',
    category: 'Food'
  },
  {
    id: '2',
    businessId: '1',
    amount: 1800000,
    type: 'income',
    date: '2026-02-13T19:45:00',
    description: 'Penjualan dinner',
    category: 'Food'
  },
  {
    id: '3',
    businessId: '2',
    amount: 3500000,
    type: 'income',
    date: '2026-02-13T14:20:00',
    description: 'Penjualan baju batik',
    category: 'Clothing'
  }
]

export const dummyProducts: Product[] = [
  {
    id: '1',
    businessId: '1',
    name: 'Nasi Goreng Spesial',
    sku: 'FOOD-001',
    price: 45000,
    stock: 50,
    minStock: 10,
    category: 'Makanan'
  },
  {
    id: '2',
    businessId: '1',
    name: 'Ayam Bakar',
    sku: 'FOOD-002',
    price: 55000,
    stock: 35,
    minStock: 10,
    category: 'Makanan'
  },
  {
    id: '3',
    businessId: '2',
    name: 'Kemeja Pria',
    sku: 'CLOTH-001',
    price: 250000,
    stock: 15,
    minStock: 5,
    category: 'Pakaian'
  }
]