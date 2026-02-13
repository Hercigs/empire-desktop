import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Building2, Package } from 'lucide-react'
import { RevenueChart } from '../components/charts/RevenueChart'

interface DashboardProps {
  onNavigate: (page: string) => void
}

export const Dashboard = ({ onNavigate }: DashboardProps) => {
  const stats = [
    {
      title: 'Total Omzet Hari Ini',
      value: 'Rp 45.2M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-[#00F5FF] to-blue-500'
    },
    {
      title: 'Total Transaksi',
      value: '342',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingBag,
      color: 'from-[#A742FF] to-purple-600'
    },
    {
      title: 'Bisnis Aktif',
      value: '12',
      change: '+2',
      trend: 'up',
      icon: Building2,
      color: 'from-[#FF3E9D] to-pink-600'
    },
    {
      title: 'Stok Kritis',
      value: '8',
      change: '-3',
      trend: 'down',
      icon: Package,
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-white/60">
          {new Date().toLocaleDateString('id-ID', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-[#141B2B] rounded-xl p-6 border border-[#1E2A3A] hover:border-[#00F5FF]/50 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} p-2.5 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-full h-full text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span>{stat.change}</span>
                </div>
              </div>
              <h3 className="text-white/60 text-sm mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#141B2B] rounded-xl p-6 border border-[#1E2A3A]">
          <h2 className="text-lg font-semibold text-white mb-6">Revenue Overview</h2>
          <RevenueChart />
        </div>

        <div className="bg-[#141B2B] rounded-xl p-6 border border-[#1E2A3A]">
          <h2 className="text-lg font-semibold text-white mb-6">Aktivitas Terbaru</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1E2A3A] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#00F5FF]/20 flex items-center justify-center">
                  <DollarSign size={16} className="text-[#00F5FF]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">Transaksi baru Rp 2.5M</p>
                  <p className="text-xs text-white/40">Restoran Nusantara • 2 menit lalu</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#141B2B] rounded-xl p-6 border border-[#1E2A3A]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">Snapshot Bisnis</h2>
          <button 
            onClick={() => onNavigate('businesses')}
            className="text-sm text-[#00F5FF] hover:text-[#00F5FF]/80 transition-colors"
            aria-label="Lihat semua bisnis"
          >
            Lihat Semua →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((_, i) => (
            <div key={i} className="bg-[#0A0F1F] rounded-lg p-4 border border-[#1E2A3A] hover:border-[#00F5FF] transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00F5FF]/20 to-[#A742FF]/20 flex items-center justify-center">
                  <Building2 size={20} className="text-[#00F5FF]" />
                </div>
                <div>
                  <h3 className="text-white font-medium">Restoran Nusantara</h3>
                  <p className="text-xs text-white/40">F&B • 12 transaksi</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-white/60">Omzet hari ini</span>
                <span className="text-white font-semibold">Rp 2.1M</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}