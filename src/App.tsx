import './index.css'
import { useState } from 'react'
import { Layout } from './components/layout/layout'
import { Dashboard } from './pages/Dashboard'
import { Businesses } from './pages/Businesses'
import { Analytics } from './pages/Analytics'
import { Customers } from './pages/Customers'
import { Notifications } from './pages/Notifications'
import { RecycleBin } from './pages/RecycleBin'
import { Settings } from './pages/Setting'
import { useBusinessData } from './hooks/UseBusinessData'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null)
  const { loading } = useBusinessData()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0F1F] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00F5FF] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-white text-xl font-semibold">Memuat Empire Desktop...</h2>
          <p className="text-white/60 mt-2">Sedang menyiapkan data bisnis Anda</p>
        </div>
      </div>
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />
      case 'businesses':
        return <Businesses 
          onSelectBusiness={(id) => {
            setSelectedBusinessId(id)
            setCurrentPage('business-detail')
          }}
        />
      case 'analytics':
        return <Analytics />
      case 'customers':
        return <Customers />
      case 'notifications':
        return <Notifications />
      case 'recycle-bin':
        return <RecycleBin />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard onNavigate={setCurrentPage} />
    }
  }

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  )
}

export default App