import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

interface BusinessCardProps {
  business: {
    id: string
    name: string
    category: string
    revenue: number
    revenueTrend: string
    transactions: number
    lowStock: number
    status: string
    logo: string | null
  }
  onClick: () => void
}

export const BusinessCard = ({ business, onClick }: BusinessCardProps) => {
  const isPositive = business.revenueTrend.includes('+')

  return (
    <div 
      onClick={onClick}
      className="bg-[#141B2B] rounded-xl p-6 border border-[#1E2A3A] hover:border-[#00F5FF] hover:shadow-lg hover:shadow-[#00F5FF]/10 transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00F5FF]/20 to-[#A742FF]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="text-xl font-bold text-white">{business.name.charAt(0)}</span>
          </div>
          <div>
            <h3 className="text-white font-semibold">{business.name}</h3>
            <p className="text-sm text-white/60">{business.category}</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/60">Omzet Hari Ini</span>
          <div className="flex items-center gap-1">
            <span className="text-white font-bold">Rp {business.revenue.toLocaleString('id-ID')}</span>
            <span className={`flex items-center text-xs ${
              isPositive ? 'text-green-400' : 'text-red-400'
            }`}>
              {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {business.revenueTrend}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-white/60">Transaksi</span>
          <span className="text-white">{business.transactions}</span>
        </div>

        {business.lowStock > 0 && (
          <div className="flex items-center gap-2 p-2 bg-red-500/10 rounded-lg border border-red-500/30">
            <AlertCircle size={14} className="text-red-400" />
            <span className="text-xs text-red-400">{business.lowStock} item stok menipis</span>
          </div>
        )}
      </div>
    </div>
  )
}