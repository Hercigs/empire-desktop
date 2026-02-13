import { BarChart3, TrendingUp, TrendingDown } from 'lucide-react'

export const Analytics = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Analitik Bisnis</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#141B2B] p-6 rounded-xl border border-[#1E2A3A]">
          <h2 className="text-lg font-semibold text-white mb-4">Perbandingan Omzet</h2>
          <div className="h-64 flex items-center justify-center text-white/40">
            Grafik perbandingan bisnis
          </div>
        </div>
        <div className="bg-[#141B2B] p-6 rounded-xl border border-[#1E2A3A]">
          <h2 className="text-lg font-semibold text-white mb-4">Top Performers</h2>
          <div className="space-y-4">
            {[1,2,3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-[#0A0F1F] rounded-lg">
                <span className="text-white">Restoran Nusantara</span>
                <span className="text-[#00F5FF] font-semibold">+24%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}