import { useState } from 'react'
import { Plus, Search, Grid3x3, Table2 } from 'lucide-react'
import { BusinessCard } from '../components/business/BusinessCard'
import { AddBusinessModal } from '../components/business/AddBusinessModal'

interface BusinessesProps {
  onSelectBusiness: (id: string) => void
}

export const Businesses = ({ onSelectBusiness }: BusinessesProps) => {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  const [showAddModal, setShowAddModal] = useState(false)

  const businesses = [
    {
      id: '1',
      name: 'Restoran Nusantara',
      category: 'F&B',
      revenue: 21500000,
      revenueTrend: '+12%',
      transactions: 45,
      lowStock: 3,
      status: 'active',
      logo: null
    },
    {
      id: '2',
      name: 'Toko Fashion Modern',
      category: 'Retail',
      revenue: 18900000,
      revenueTrend: '+8%',
      transactions: 32,
      lowStock: 1,
      status: 'active',
      logo: null
    },
    {
      id: '3',
      name: 'Bengkel Motor Jaya',
      category: 'Otomotif',
      revenue: 12300000,
      revenueTrend: '-2%',
      transactions: 28,
      lowStock: 5,
      status: 'active',
      logo: null
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Manajemen Bisnis</h1>
          <p className="text-white/60 mt-1">Kelola semua portofolio bisnis Anda</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00F5FF] to-[#A742FF] rounded-lg text-white font-medium hover:opacity-90 transition-all hover:scale-105"
          aria-label="Tambah bisnis baru"
        >
          <Plus size={20} />
          Tambah Bisnis
        </button>
      </div>

      <div className="flex items-center justify-between bg-[#141B2B] p-4 rounded-lg border border-[#1E2A3A]">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text"
              placeholder="Cari bisnis..."
              className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg pl-10 pr-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-[#00F5FF] focus:ring-1 focus:ring-[#00F5FF]/50 transition-all"
              aria-label="Cari bisnis"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid' 
                ? 'bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]' 
                : 'bg-[#0A0F1F] text-white/60 hover:text-white hover:bg-[#1E2A3A]'
            }`}
            aria-label="Tampilan grid"
          >
            <Grid3x3 size={18} />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'table' 
                ? 'bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]' 
                : 'bg-[#0A0F1F] text-white/60 hover:text-white hover:bg-[#1E2A3A]'
            }`}
            aria-label="Tampilan tabel"
          >
            <Table2 size={18} />
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((business) => (
            <BusinessCard 
              key={business.id} 
              business={business}
              onClick={() => onSelectBusiness(business.id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#141B2B] rounded-lg border border-[#1E2A3A] overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#0A0F1F] border-b border-[#1E2A3A]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Nama Bisnis</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Kategori</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Omzet Hari Ini</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Transaksi</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E2A3A]">
              {businesses.map((business) => (
                <tr 
                  key={business.id} 
                  className="hover:bg-[#1E2A3A] transition-colors cursor-pointer"
                  onClick={() => onSelectBusiness(business.id)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00F5FF]/20 to-[#A742FF]/20 flex items-center justify-center">
                        <span className="text-white font-semibold">{business.name.charAt(0)}</span>
                      </div>
                      <span className="text-white font-medium">{business.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-white/80">{business.category}</td>
                  <td className="px-6 py-4">
                    <span className="text-white font-medium">Rp {business.revenue.toLocaleString('id-ID')}</span>
                  </td>
                  <td className="px-6 py-4 text-white/80">{business.transactions}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs border border-green-500/30">
                      Aktif
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AddBusinessModal 
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}