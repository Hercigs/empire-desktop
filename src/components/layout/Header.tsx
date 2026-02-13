import { useState } from 'react'
import { Search, Bell, User, Moon, Sun } from 'lucide-react'

export const Header = () => {
  const [isDark, setIsDark] = useState(true)
  const [notifications] = useState(3)

  return (
    <header className="bg-[#141B2B] border-b border-[#1E2A3A] px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text"
              placeholder="Cari bisnis, transaksi..."
              className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg pl-10 pr-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-[#00F5FF] focus:ring-1 focus:ring-[#00F5FF]/50 transition-all"
              aria-label="Pencarian global"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="relative p-2 rounded-lg hover:bg-[#1E2A3A] transition-colors"
            aria-label="Notifikasi"
          >
            <Bell size={20} className="text-white/70 hover:text-white" />
            {notifications > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#FF3E9D] rounded-full animate-pulse" />
            )}
          </button>

          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-lg hover:bg-[#1E2A3A] transition-colors"
            aria-label={isDark ? "Mode terang" : "Mode gelap"}
          >
            {isDark ? (
              <Sun size={20} className="text-white/70 hover:text-white" />
            ) : (
              <Moon size={20} className="text-white/70 hover:text-white" />
            )}
          </button>

          <button 
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#1E2A3A] transition-colors"
            aria-label="Profil pengguna"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#00F5FF] to-[#A742FF] flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
            <span className="text-white text-sm hidden md:block">John Doe</span>
          </button>
        </div>
      </div>
    </header>
  )
}