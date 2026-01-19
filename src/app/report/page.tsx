'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createReport } from '@/app/actions/report'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import dynamic from 'next/dynamic'

const MapComponent = dynamic(() => import('@/components/MapComponent'), { ssr: false })

export default function ReportPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  
  // Form Data Slide 1 - Form Aduan
  const [formAduan, setFormAduan] = useState({
    reportCategory: '',
    title: '',
    description: '',
    incidentDate: '',
    locationDetail: '',
    targetOPD: '',
    reportType: ''
  })
  
  // Form Data Slide 2 - Data Diri
  const [formDataDiri, setFormDataDiri] = useState({
    reporterName: '',
    reporterEmail: '',
    reporterPhone: '',
    reporterGender: '',
    reporterBirthDate: '',
    reporterAddress: ''
  })
  
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          setError('Tidak dapat mengakses lokasi. Pastikan izin lokasi diaktifkan.')
        }
      )
    }
  }, [])
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validasi ukuran file (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran file maksimal 5MB')
        return
      }
      
      // Validasi tipe file
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf', 'video/mp4', 'video/mpeg']
      if (!allowedTypes.includes(file.type)) {
        setError('Hanya file gambar, PDF, dan video yang diperbolehkan')
        return
      }
      
      setUploadedFile(file)
      setError('')
    }
  }
  
  const handleNextStep = () => {
    // Validasi form slide 1
    if (!formAduan.reportCategory) {
      setError('Kategori Aduan harus diisi')
      return
    }
    if (!formAduan.title) {
      setError('Judul Aduan harus diisi')
      return
    }
    if (!formAduan.description) {
      setError('Isi Aduan harus diisi')
      return
    }
    if (!formAduan.incidentDate) {
      setError('Tanggal Kejadian harus diisi')
      return
    }
    if (!location) {
      setError('Lokasi Kejadian harus ditentukan pada peta')
      return
    }
    if (!formAduan.reportType) {
      setError('Jenis Aduan harus diisi')
      return
    }
    if (!uploadedFile) {
      setError('Lampiran Aduan harus diunggah')
      return
    }
    
    setError('')
    setCurrentStep(2)
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validasi form slide 2
    if (!formDataDiri.reporterName) {
      setError('Nama harus diisi')
      return
    }
    if (!formDataDiri.reporterEmail) {
      setError('Email harus diisi')
      return
    }
    if (!formDataDiri.reporterPhone) {
      setError('Nomor Handphone harus diisi')
      return
    }
    if (!formDataDiri.reporterGender) {
      setError('Jenis Kelamin harus diisi')
      return
    }
    if (!formDataDiri.reporterBirthDate) {
      setError('Tanggal Lahir harus diisi')
      return
    }
    if (!formDataDiri.reporterAddress) {
      setError('Alamat harus diisi')
      return
    }
    
    if (!location) {
      setError('Lokasi belum tersedia')
      return
    }
    
    setLoading(true)
    setError('')
    
    const result = await createReport({
      ...formAduan,
      ...formDataDiri,
      lat: location.lat,
      lng: location.lng,
      attachmentFile: uploadedFile
    })
    
    setLoading(false)
    
    if (result.success) {
      router.push('/dashboard')
    } else {
      setError(result.error || 'Gagal membuat laporan')
    }
  }
  
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-[#1e293b] py-2.5 text-center text-white text-[11px] font-semibold tracking-widest uppercase border-b border-white/10">
        Pemerintah Kabupaten Pasuruan — Sistem Pelaporan Darurat
      </div>

      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="bg-blue-700 p-2 rounded">
                <span className="text-white text-2xl">🏛️</span>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-tight leading-none text-blue-700">SIAGA PASURUAN</span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Form Pelaporan</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition-colors">
                Beranda
              </Link>
              <Link href="/dashboard" className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition-colors">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-red-100 text-red-700 text-[11px] font-bold uppercase tracking-widest mb-6 border border-red-200">
            Layanan Darurat 24 Jam
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Form Pengaduan
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Lengkapi formulir pengaduan dengan detail kejadian dan data diri Anda
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            <div className={`flex items-center gap-2 ${currentStep === 1 ? 'text-blue-700' : 'text-slate-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${currentStep === 1 ? 'bg-blue-700 text-white' : 'bg-slate-200'}`}>
                1
              </div>
              <span className="font-semibold">Form Aduan</span>
            </div>
            <div className="w-16 h-1 bg-slate-200"></div>
            <div className={`flex items-center gap-2 ${currentStep === 2 ? 'text-blue-700' : 'text-slate-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${currentStep === 2 ? 'bg-blue-700 text-white' : 'bg-slate-200'}`}>
                2
              </div>
              <span className="font-semibold">Data Diri</span>
            </div>
          </div>
        </div>

        <Card className="bg-white border-slate-200 shadow-xl rounded-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-slate-200 p-8">
            <CardTitle className="text-slate-900 text-2xl font-bold">
              {currentStep === 1 ? 'Form Aduan' : 'Data Diri'}
            </CardTitle>
            <p className="text-slate-600 text-sm mt-2">
              {currentStep === 1 
                ? 'Lengkapi informasi kejadian yang ingin dilaporkan' 
                : 'Lengkapi data diri Anda untuk verifikasi'}
            </p>
          </CardHeader>
          <CardContent className="p-8">
            {error && (
              <Alert className="mb-6 bg-red-50 border-red-200 text-red-700">
                <AlertDescription className="font-semibold">⚠️ {error}</AlertDescription>
              </Alert>
            )}
            
            {/* SLIDE 1 - FORM ADUAN */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Kategori Aduan <span className="text-red-600">*</span>
                  </label>
                  <Select value={formAduan.reportCategory} onValueChange={(value) => setFormAduan({...formAduan, reportCategory: value})}>
                    <SelectTrigger className="bg-slate-50 border-slate-300 h-12">
                      <SelectValue placeholder="Pilih kategori aduan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="infrastruktur">Infrastruktur</SelectItem>
                      <SelectItem value="keamanan">Keamanan</SelectItem>
                      <SelectItem value="kesehatan">Kesehatan</SelectItem>
                      <SelectItem value="lingkungan">Lingkungan</SelectItem>
                      <SelectItem value="sosial">Sosial</SelectItem>
                      <SelectItem value="lainnya">Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Judul Aduan <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="text"
                    value={formAduan.title}
                    onChange={(e) => setFormAduan({...formAduan, title: e.target.value})}
                    placeholder="Contoh: Jalan Rusak di Depan Pasar"
                    className="bg-slate-50 border-slate-300 h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Isi Aduan / Saran <span className="text-red-600">*</span>
                  </label>
                  <Textarea
                    value={formAduan.description}
                    onChange={(e) => setFormAduan({...formAduan, description: e.target.value})}
                    placeholder="Jelaskan detail kejadian atau saran Anda..."
                    rows={6}
                    className="bg-slate-50 border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Tanggal Kejadian <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="date"
                    value={formAduan.incidentDate}
                    onChange={(e) => setFormAduan({...formAduan, incidentDate: e.target.value})}
                    className="bg-slate-50 border-slate-300 h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Lokasi Kejadian <span className="text-red-600">*</span>
                  </label>
                  <div className="mb-3">
                    <p className="text-sm text-slate-600 mb-2">
                      Klik pada peta untuk menentukan lokasi kejadian. Pastikan koordinat sudah sesuai.
                    </p>
                    {location && (
                      <div className="p-3 bg-green-50 border border-green-200 rounded text-sm text-green-700 font-semibold">
                        ✓ Koordinat: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                      </div>
                    )}
                  </div>
                  <div className="h-[400px] rounded-lg overflow-hidden border-2 border-slate-300">
                    <MapComponent
                      center={location || { lat: -7.6454, lng: 112.9075 }}
                      zoom={13}
                      onClick={(lat, lng) => setLocation({ lat, lng })}
                      markers={location ? [{ lat: location.lat, lng: location.lng, title: 'Lokasi Kejadian' }] : []}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    OPD Tujuan
                  </label>
                  <Select value={formAduan.targetOPD} onValueChange={(value) => setFormAduan({...formAduan, targetOPD: value})}>
                    <SelectTrigger className="bg-slate-50 border-slate-300 h-12">
                      <SelectValue placeholder="Pilih OPD tujuan (opsional)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dinas-pekerjaan-umum">Dinas Pekerjaan Umum</SelectItem>
                      <SelectItem value="dinas-kesehatan">Dinas Kesehatan</SelectItem>
                      <SelectItem value="dinas-lingkungan-hidup">Dinas Lingkungan Hidup</SelectItem>
                      <SelectItem value="satpol-pp">Satuan Polisi Pamong Praja</SelectItem>
                      <SelectItem value="bpbd">BPBD</SelectItem>
                      <SelectItem value="dinas-sosial">Dinas Sosial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Jenis Aduan <span className="text-red-600">*</span>
                  </label>
                  <Select value={formAduan.reportType} onValueChange={(value) => setFormAduan({...formAduan, reportType: value})}>
                    <SelectTrigger className="bg-slate-50 border-slate-300 h-12">
                      <SelectValue placeholder="Pilih jenis aduan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pengaduan">Pengaduan</SelectItem>
                      <SelectItem value="aspirasi">Aspirasi</SelectItem>
                      <SelectItem value="permintaan-informasi">Permintaan Informasi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Lampiran Aduan <span className="text-red-600">*</span>
                  </label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden"
                      accept="image/*,application/pdf,video/*"
                      onChange={handleFileUpload}
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <div className="text-4xl mb-3">📎</div>
                      <p className="font-semibold text-slate-700 mb-1">
                        Klik untuk unggah gambar, PDF, atau video
                      </p>
                      <p className="text-sm text-slate-500">
                        File yang diunggah max 5MB, hanya gambar, PDF, dan video yang diperbolehkan.
                      </p>
                      {uploadedFile && (
                        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded inline-block">
                          <p className="text-sm text-green-700 font-semibold">
                            ✓ File terpilih: {uploadedFile.name}
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    onClick={() => router.push('/')}
                    variant="outline"
                    className="flex-1 h-14 text-lg font-bold"
                  >
                    Kembali
                  </Button>
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    className="flex-1 h-14 text-lg font-bold bg-blue-700 hover:bg-blue-800"
                  >
                    Lanjut ke Data Diri →
                  </Button>
                </div>
              </div>
            )}

            {/* SLIDE 2 - DATA DIRI */}
            {currentStep === 2 && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Nama <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="text"
                    value={formDataDiri.reporterName}
                    onChange={(e) => setFormDataDiri({...formDataDiri, reporterName: e.target.value})}
                    placeholder="Nama lengkap Anda"
                    className="bg-slate-50 border-slate-300 h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="email"
                    value={formDataDiri.reporterEmail}
                    onChange={(e) => setFormDataDiri({...formDataDiri, reporterEmail: e.target.value})}
                    placeholder="email@example.com"
                    className="bg-slate-50 border-slate-300 h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Nomor Handphone <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="tel"
                    value={formDataDiri.reporterPhone}
                    onChange={(e) => setFormDataDiri({...formDataDiri, reporterPhone: e.target.value})}
                    placeholder="08xxxxxxxxxx"
                    className="bg-slate-50 border-slate-300 h-12"
                  />
                  <p className="text-sm text-slate-500 mt-2">
                    Pastikan nomor handphone aktif dan dapat dihubungi. Nomor ini akan digunakan untuk verifikasi dan komunikasi terkait aduan Anda.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Jenis Kelamin <span className="text-red-600">*</span>
                  </label>
                  <Select value={formDataDiri.reporterGender} onValueChange={(value) => setFormDataDiri({...formDataDiri, reporterGender: value})}>
                    <SelectTrigger className="bg-slate-50 border-slate-300 h-12">
                      <SelectValue placeholder="Pilih jenis kelamin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="laki-laki">Laki-laki</SelectItem>
                      <SelectItem value="perempuan">Perempuan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Tanggal Lahir <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="date"
                    value={formDataDiri.reporterBirthDate}
                    onChange={(e) => setFormDataDiri({...formDataDiri, reporterBirthDate: e.target.value})}
                    className="bg-slate-50 border-slate-300 h-12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3 text-slate-700">
                    Alamat <span className="text-red-600">*</span>
                  </label>
                  <Textarea
                    value={formDataDiri.reporterAddress}
                    onChange={(e) => setFormDataDiri({...formDataDiri, reporterAddress: e.target.value})}
                    placeholder="Alamat lengkap Anda"
                    rows={4}
                    className="bg-slate-50 border-slate-300"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    variant="outline"
                    className="flex-1 h-14 text-lg font-bold"
                  >
                    ← Kembali
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 h-14 text-lg font-bold bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
                  >
                    {loading ? (
                      <span className="flex items-center gap-3">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Mengirim...
                      </span>
                    ) : (
                      <span className="flex items-center gap-3">
                        <span className="text-2xl">🚨</span>
                        KIRIM PENGADUAN
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
