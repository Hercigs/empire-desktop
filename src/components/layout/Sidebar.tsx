import { 
  LayoutDashboard, 
  Building2, 
  BarChart3, 
  Users, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Archive,
  Bell
} from 'lucide-react'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  currentPage: string
  onNavigate: (page: string) => void
}

export const Sidebar = ({ collapsed, onToggle, currentPage, onNavigate }: SidebarProps) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'businesses', label: 'Bisnis', icon: Building2 },
    { id: 'analytics', label: 'Analitik', icon: BarChart3 },
    { id: 'customers', label: 'Pelanggan', icon: Users },
    { id: 'notifications', label: 'Notifikasi', icon: Bell },
    { id: 'recycle-bin', label: 'Recycle Bin', icon: Archive },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ]

  return (
    <div 
      className={`bg-[#141B2B] border-r border-[#1E2A3A] transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b border-[#1E2A3A]">
        {!collapsed && (
          <h1 className="text-xl font-bold bg-gradient-to-r from-[#00F5FF] to-[#A742FF] bg-clip-text text-transparent">
            EMPIRE
          </h1>
        )}
        <button 
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-[#1E2A3A] transition-colors text-white/70 hover:text-white"
          aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all
                ${isActive 
                  ? 'bg-gradient-to-r from-[#00F5FF]/20 to-[#A742FF]/20 border-l-4 border-[#00F5FF] shadow-[0_0_10px_rgba(0,245,255,0.3)]' 
                  : 'hover:bg-[#1E2A3A] text-white/70 hover:text-white'
                }
                ${collapsed ? 'justify-center' : 'justify-start'}
              `}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={20} className={isActive ? 'text-[#00F5FF]' : ''} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          )
        })}
      </nav>
    </div>
  )
}