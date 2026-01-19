import Link from 'next/link'
import { Button } from '@/components/ui/button'
import MapComponent from '@/components/MapComponent'
import InstansiLogo from '@/components/InstansiLogo'
import { Building2, AlertCircle, BarChart3, CheckCircle, Clock, Phone, MapPin } from 'lucide-react'

export default function Home() {
  return (
    <div className="bg-slate-50 text-slate-800">
      <div className="bg-[#1e293b] py-2.5 text-center text-white text-[11px] font-semibold tracking-widest uppercase border-b border-white/10">
        Pemerintah Kabupaten Pasuruan — Layanan Tanggap Darurat Terintegrasi
      </div>

      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="bg-blue-700 p-2 rounded">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-tight leading-none text-blue-700">SIAGA PASURUAN</span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Kabupaten Pasuruan</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-10">
              <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition-colors">
                Beranda
              </Link>
              <Link href="/dashboard" className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition-colors">
                Layanan
              </Link>
              <Link href="/dashboard" className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition-colors">
                Statistik
              </Link>
              <Link href="/report">
                <Button className="bg-blue-700 text-white px-6 py-2.5 rounded text-sm font-bold hover:bg-blue-800 transition-all shadow-sm">
                  Laporkan Kejadian
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <header className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-slate-100 pt-24 pb-32 lg:pt-32 lg:pb-44 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative z-20">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-blue-100 text-blue-700 text-[11px] font-bold uppercase tracking-widest mb-8 border border-blue-200">
                Pusat Kendali 24 Jam
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] mb-8">
                Layanan Darurat Warga <br/>
                <span className="text-blue-700">Tanggapi Dengan Cepat</span>
              </h1>
              <p className="text-xl text-slate-600 mb-12 max-w-xl leading-relaxed">
                Koordinasi pusat penanganan keadaan darurat terpadu untuk wilayah Kabupaten Pasuruan. Memastikan respon cepat dari BPBD, Medis, dan Keamanan.
              </p>
              <div className="flex flex-wrap gap-5">
                <Link href="/report">
                  <Button className="flex items-center gap-3 bg-blue-700 text-white px-10 py-4 rounded text-lg font-bold hover:bg-blue-800 transition-all shadow-md">
                    <AlertCircle className="w-5 h-5" />
                    Laporkan Sekarang
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="outline" className="flex items-center gap-3 bg-white border-2 border-slate-300 px-10 py-4 rounded text-lg font-bold hover:bg-slate-50 transition-all shadow-md">
                    <BarChart3 className="w-5 h-5" />
                    Data Dashboard
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative z-10">
              <div className="bg-white p-2 rounded-lg shadow-xl border border-slate-200 h-[500px] relative z-0">
                <MapComponent />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-md shadow-xl border border-slate-200 flex items-center gap-5 z-20">
                <div className="bg-blue-100 p-3 rounded">
                  <Clock className="w-6 h-6 text-blue-700" />
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-slate-900 leading-none">12.4 Min</div>
                  <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Response Time Avg</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-24">
            <h2 className="text-3xl font-bold mb-6 text-slate-900 uppercase tracking-tight">
              Fungsi Layanan SIAGA PASURUAN
            </h2>
            <div className="h-1 w-24 bg-blue-700 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-10 rounded-lg bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 shadow-md hover:shadow-xl hover:border-red-300 transition-all h-full flex flex-col">
              <div className="bg-red-600 w-14 h-14 rounded flex items-center justify-center text-white mb-8 shadow-md">
                <AlertCircle className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">Pelaporan Kejadian</h3>
              <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                Sistem pelaporan real-time berbasis koordinat GPS untuk akurasi lokasi petugas.
              </p>
              <Link href="/report" className="text-red-600 text-sm font-bold flex items-center gap-2 hover:underline">
                Prosedur Laporan <span>→</span>
              </Link>
            </div>
            <div className="p-10 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 shadow-md hover:shadow-xl hover:border-blue-300 transition-all h-full flex flex-col">
              <div className="bg-blue-600 w-14 h-14 rounded flex items-center justify-center text-white mb-8 shadow-md">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">Pemantauan Status</h3>
              <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                Transparansi publik dalam memantau setiap tahapan respon dan penanganan laporan.
              </p>
              <Link href="/dashboard" className="text-blue-600 text-sm font-bold flex items-center gap-2 hover:underline">
                Cek Status Laporan <span>→</span>
              </Link>
            </div>
            <div className="p-10 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 shadow-md hover:shadow-xl hover:border-green-300 transition-all h-full flex flex-col">
              <div className="bg-green-600 w-14 h-14 rounded flex items-center justify-center text-white mb-8 shadow-md">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">Koordinasi Instansi</h3>
              <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                Integrasi lintas sektor antara BPBD, Kepolisian, Rumah Sakit, dan Pemadam Kebakaran.
              </p>
              <Link href="/dashboard" className="text-green-600 text-sm font-bold flex items-center gap-2 hover:underline">
                Daftar Instansi <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-3 text-slate-900">Laporan Terbaru</h2>
              <p className="text-slate-600">Monitoring laporan aktif dari berbagai wilayah di Kabupaten Pasuruan.</p>
            </div>
            <Link href="/dashboard">
              <Button variant="outline" className="bg-white px-8 py-3 rounded border-2 border-slate-300 text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition-all">
                Semua Data Laporan
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded border-l-4 border-l-red-600 shadow-md hover:shadow-xl transition-all flex flex-col min-h-[280px]">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-600 bg-red-50 px-3 py-1 rounded">Darurat</span>
                <span className="text-[10px] font-medium text-slate-400">1 Menit Lalu</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 leading-tight">Kebakaran Lahan - Pandaan</h4>
              <p className="text-slate-600 text-sm mb-8 flex-grow">
                Tim Damkar Pos Pandaan telah dikerahkan ke lokasi titik api.
              </p>
              <Button variant="outline" className="w-full border-2 border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded">
                Detail Kejadian
              </Button>
            </div>
            <div className="bg-white p-8 rounded border-l-4 border-l-orange-600 shadow-md hover:shadow-xl transition-all flex flex-col min-h-[280px]">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded">Lalu Lintas</span>
                <span className="text-[10px] font-medium text-slate-400">14 Menit Lalu</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 leading-tight">Pohon Tumbang - Beji</h4>
              <p className="text-slate-600 text-sm mb-8 flex-grow">
                Penanganan sedang berlangsung oleh tim DLH dan BPBD.
              </p>
              <Button variant="outline" className="w-full border-2 border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded">
                Detail Kejadian
              </Button>
            </div>
            <div className="bg-white p-8 rounded border-l-4 border-l-blue-600 shadow-md hover:shadow-xl transition-all flex flex-col min-h-[280px]">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded">Medis</span>
                <span className="text-[10px] font-medium text-slate-400">45 Menit Lalu</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 leading-tight">Lakalantas - Bangil</h4>
              <p className="text-slate-600 text-sm mb-8 flex-grow">
                Ambulans RSUD Bangil sudah di lokasi untuk evakuasi korban.
              </p>
              <Button variant="outline" className="w-full border-2 border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded">
                Detail Kejadian
              </Button>
            </div>
            <div className="bg-white p-8 rounded border-l-4 border-l-green-600 shadow-md hover:shadow-xl transition-all flex flex-col min-h-[280px]">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-green-600 bg-green-50 px-3 py-1 rounded">Infra</span>
                <span className="text-[10px] font-medium text-slate-400">2 Jam Lalu</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 leading-tight">Tiang Miring - Gempol</h4>
              <p className="text-slate-600 text-sm mb-8 flex-grow">
                Laporan telah diteruskan ke PLN UP3 Pasuruan untuk perbaikan.
              </p>
              <Button variant="outline" className="w-full border-2 border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded">
                Detail Kejadian
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto rounded-lg bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900 p-16 lg:p-24 relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-tight">
                Prosedur Penanganan Laporan
              </h2>
              <p className="text-slate-300 max-w-2xl mx-auto text-lg leading-relaxed">
                Alur koordinasi standar operasional dalam melayani setiap laporan masyarakat.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-16 relative">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm p-10 rounded border border-white/20 min-h-[240px] flex flex-col hover:bg-white/15 transition-all">
                  <div className="text-blue-300 text-6xl font-black absolute -top-4 -left-2 select-none">01</div>
                  <h3 className="text-xl font-bold text-white mb-6 pt-4">Validasi Laporan</h3>
                  <p className="text-slate-300 text-sm leading-relaxed flex-grow">
                    Sistem menerima laporan dan melakukan verifikasi data serta koordinat lokasi secara digital.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm p-10 rounded border border-white/20 min-h-[240px] flex flex-col hover:bg-white/15 transition-all">
                  <div className="text-blue-300 text-6xl font-black absolute -top-4 -left-2 select-none">02</div>
                  <h3 className="text-xl font-bold text-white mb-6 pt-4">Disposisi Petugas</h3>
                  <p className="text-slate-300 text-sm leading-relaxed flex-grow">
                    Pusat kendali meneruskan laporan ke instansi berwenang terdekat dari titik lokasi kejadian.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm p-10 rounded border border-white/20 min-h-[240px] flex flex-col hover:bg-white/15 transition-all">
                  <div className="text-blue-300 text-6xl font-black absolute -top-4 -left-2 select-none">03</div>
                  <h3 className="text-xl font-bold text-white mb-6 pt-4">Respon & Penyelesaian</h3>
                  <p className="text-slate-300 text-sm leading-relaxed flex-grow">
                    Petugas melakukan tindakan di lapangan dan mengunggah bukti penyelesaian laporan.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-20 text-center">
              <Button className="bg-white text-slate-900 px-12 py-4 rounded font-bold text-lg hover:bg-slate-100 transition-all shadow-lg">
                Pelajari Panduan Teknis
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-center text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mb-16">
            Instansi Terkait
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 items-center justify-items-center">
            <div className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-20 h-20 rounded-lg overflow-hidden shadow-md bg-white border border-slate-200 flex items-center justify-center p-2">
                <InstansiLogo 
                  src="https://bnpb.go.id/img/logo-bnpb.png"
                  alt="BPBD Logo"
                  fallbackText="BPBD"
                  fallbackColor="text-red-600"
                />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">BPBD</span>
            </div>
            <div className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-20 h-20 rounded-lg overflow-hidden shadow-md bg-white border border-slate-200 flex items-center justify-center p-2">
                <InstansiLogo 
                  src="https://www.polri.go.id/assets/images/logo-polri.png"
                  alt="Polres Logo"
                  fallbackText="POLRI"
                  fallbackColor="text-blue-600"
                />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">POLRES</span>
            </div>
            <div className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-20 h-20 rounded-lg overflow-hidden shadow-md bg-white border border-slate-200 flex items-center justify-center p-2">
                <InstansiLogo 
                  src="https://www.kemkes.go.id/img/logo-kemenkes.png"
                  alt="Dinkes Logo"
                  fallbackText="DINKES"
                  fallbackColor="text-green-600"
                />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">DINKES</span>
            </div>
            <div className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-20 h-20 rounded-lg overflow-hidden shadow-md bg-white border border-slate-200 flex items-center justify-center p-2">
                <InstansiLogo 
                  src="https://satpolpp.jakarta.go.id/assets/images/logo-satpolpp.png"
                  alt="Satpol PP Logo"
                  fallbackText="SATPOL PP"
                  fallbackColor="text-purple-600"
                />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">SATPOL PP</span>
            </div>
            <div className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-20 h-20 rounded-lg overflow-hidden shadow-md bg-white border border-slate-200 flex items-center justify-center p-2">
                <InstansiLogo 
                  src="https://www.kominfo.go.id/img/logo-kominfo.png"
                  alt="Diskominfo Logo"
                  fallbackText="KOMINFO"
                  fallbackColor="text-cyan-600"
                />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">DISKOMINFO</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-300 pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-blue-700 p-2 rounded">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight text-white">SIAGA PASURUAN</span>
              </div>
              <p className="text-slate-500 max-w-sm mb-10 leading-relaxed text-sm">
                Pusat Layanan Darurat Terpadu Kabupaten Pasuruan. Mengelola laporan masyarakat untuk respon cepat penanganan kedaruratan di seluruh wilayah kabupaten.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-8 text-sm uppercase tracking-widest">Informasi</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link href="/" className="hover:text-white transition-colors">Profil Layanan</Link></li>
                <li><Link href="/report" className="hover:text-white transition-colors">Panduan Pengguna</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Publikasi Data</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-8 text-sm uppercase tracking-widest">Kontak Resmi</h4>
              <ul className="space-y-6 text-sm">
                <li className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-blue-400" />
                  <span className="font-extrabold text-white text-xl">112</span>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-blue-400 mt-1" />
                  <span className="text-slate-500 leading-relaxed">
                    Komp. Perkantoran Pemkab Pasuruan, Jl. Raya Pasuruan No. 12
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-12 text-center">
            <p className="text-[11px] text-slate-600 font-bold uppercase tracking-[0.15em] leading-relaxed">
              © 2026 Pemerintah Kabupaten Pasuruan.<br/>
              Dinas Komunikasi dan Informatika. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
