import { useState } from 'react'
import { X, ChevronRight, ChevronLeft, Check } from 'lucide-react'

interface AddBusinessModalProps {
  isOpen: boolean
  onClose: () => void
}

export const AddBusinessModal = ({ isOpen, onClose }: AddBusinessModalProps) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    bankName: '',
    bankAccount: '',
    bankHolder: '',
    initialCapital: ''
  })

  if (!isOpen) return null

  const handleSubmit = () => {
    console.log('Saving business:', formData)
    onClose()
    setStep(1)
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-[#141B2B] rounded-xl border border-[#1E2A3A] w-full max-w-2xl">
        <div className="flex items-center justify-between p-6 border-b border-[#1E2A3A]">
          <h2 className="text-xl font-bold text-white">Tambah Bisnis Baru</h2>
          <button 
            onClick={onClose} 
            className="p-2 rounded-lg hover:bg-[#1E2A3A] transition-colors"
            aria-label="Tutup modal"
          >
            <X size={20} className="text-white/60" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Nama Bisnis *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50"
                  placeholder="Contoh: Restoran Nusantara"
                  aria-label="Nama bisnis"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Kategori</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50"
                  aria-label="Pilih kategori bisnis"
                >
                  <option value="">Pilih kategori</option>
                  <option value="F&B">F&B</option>
                  <option value="Retail">Retail</option>
                  <option value="Otomotif">Otomotif</option>
                  <option value="Teknologi">Teknologi</option>
                  <option value="Jasa">Jasa</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Deskripsi</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50 resize-none"
                  placeholder="Deskripsi bisnis..."
                  aria-label="Deskripsi bisnis"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Alamat</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50"
                  placeholder="Jl. Contoh No. 123"
                  aria-label="Alamat bisnis"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Telepon</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50"
                    placeholder="021-555-1234"
                    aria-label="Nomor telepon"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50"
                    placeholder="bisnis@example.com"
                    aria-label="Email bisnis"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Bank</label>
                <select
                  value={formData.bankName}
                  onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                  className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50"
                  aria-label="Pilih bank"
                >
                  <option value="">Pilih bank</option>
                  <option value="BCA">BCA</option>
                  <option value="Mandiri">Mandiri</option>
                  <option value="BNI">BNI</option>
                  <option value="BRI">BRI</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">No. Rekening</label>
                <input
                  type="text"
                  value={formData.bankAccount}
                  onChange={(e) => setFormData({...formData, bankAccount: e.target.value})}
                  className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50"
                  placeholder="1234567890"
                  aria-label="Nomor rekening"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Atas Nama</label>
                <input
                  type="text"
                  value={formData.bankHolder}
                  onChange={(e) => setFormData({...formData, bankHolder: e.target.value})}
                  className="w-full bg-[#0A0F1F] border border-[#1E2A3A] rounded-lg px-4 py-2 text-white focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF]/50"
                  placeholder="PT. Empire Indonesia"
                  aria-label="Atas nama rekening"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="bg-[#0A0F1F] rounded-lg p-6 border border-[#1E2A3A]">
                <h3 className="text-lg font-semibold text-white mb-4">Ringkasan Bisnis</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-white/60">Nama:</span>
                    <span className="text-white font-medium">{formData.name || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Kategori:</span>
                    <span className="text-white">{formData.category || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Alamat:</span>
                    <span className="text-white">{formData.address || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Kontak:</span>
                    <span className="text-white">{formData.phone || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Email:</span>
                    <span className="text-white">{formData.email || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Bank:</span>
                    <span className="text-white">{formData.bankName || '-'} - {formData.bankAccount || '-'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-6 border-t border-[#1E2A3A]">
          <button
            onClick={() => setStep(step - 1)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              step === 1 
                ? 'opacity-50 cursor-not-allowed bg-[#1E2A3A] text-white/40' 
                : 'bg-[#1E2A3A] text-white hover:bg-[#2A3A4A]'
            }`}
            disabled={step === 1}
            aria-label="Langkah sebelumnya"
          >
            <ChevronLeft size={18} />
            Sebelumnya
          </button>
          
          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#00F5FF] to-[#A742FF] rounded-lg text-white font-medium hover:opacity-90 transition-all"
              aria-label="Langkah selanjutnya"
            >
              Selanjutnya
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg text-white font-medium hover:opacity-90 transition-all"
              aria-label="Simpan bisnis"
            >
              Simpan
              <Check size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}