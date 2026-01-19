'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getReports } from '@/app/actions/report'
import { getOfficers } from '@/app/actions/officer'
import ReportList from '@/components/dashboard/ReportList'
import MapView from '@/components/dashboard/MapView'
import { Report, Officer } from '@prisma/client'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [officers, setOfficers] = useState<Officer[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    loadData()
    
    const interval = setInterval(loadData, 10000)
    return () => clearInterval(interval)
  }, [])
  
  const loadData = async () => {
    const [reportsResult, officersResult] = await Promise.all([
      getReports(),
      getOfficers()
    ])
    
    if (reportsResult.success && reportsResult.reports) {
      setReports(reportsResult.reports)
    }
    
    if (officersResult.success && officersResult.officers) {
      setOfficers(officersResult.officers)
    }
    
    setLoading(false)
  }
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto mb-4"></div>
          <div className="text-lg text-slate-700">Memuat data sistem...</div>
        </div>
      </div>
    )
  }
  
  const criticalReports = reports.filter(r => r.priority === 'CRITICAL').length
  const pendingReports = reports.filter(r => r.status === 'PENDING').length
  const resolvedReports = reports.filter(r => r.status === 'RESOLVED').length
  const availableOfficers = officers.filter(o => o.isAvailable).length
  
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-[#1e293b] py-2.5 text-center text-white text-[11px] font-semibold tracking-widest uppercase border-b border-white/10">
        Pemerintah Kabupaten Pasuruan — Dashboard Monitoring Real-time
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
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Dashboard Monitoring</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition-colors">
                Beranda
              </Link>
              <Link href="/report">
                <Button className="bg-blue-700 text-white px-6 py-2.5 rounded text-sm font-bold hover:bg-blue-800 transition-all shadow-sm">
                  Laporkan Kejadian
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm text-slate-600 font-semibold">Live</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard Monitoring</h1>
          <p className="text-slate-600">Pemantauan laporan dan petugas secara real-time</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-slate-200 shadow-md p-6 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 uppercase tracking-wide font-bold">Total Laporan</span>
              <span className="text-3xl">📊</span>
            </div>
            <div className="text-4xl font-extrabold text-slate-900 mb-2">{reports.length}</div>
            <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-xs font-bold">
              Active
            </Badge>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200 shadow-md p-6 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-red-700 uppercase tracking-wide font-bold">Critical</span>
              <span className="text-3xl">🚨</span>
            </div>
            <div className="text-4xl font-extrabold text-red-600 mb-2">{criticalReports}</div>
            <Badge className="bg-red-100 text-red-700 border-red-200 text-xs font-bold">
              Urgent
            </Badge>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200 shadow-md p-6 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-yellow-700 uppercase tracking-wide font-bold">Pending</span>
              <span className="text-3xl">⏳</span>
            </div>
            <div className="text-4xl font-extrabold text-yellow-600 mb-2">{pendingReports}</div>
            <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 text-xs font-bold">
              Waiting
            </Badge>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 shadow-md p-6 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-green-700 uppercase tracking-wide font-bold">Petugas Aktif</span>
              <span className="text-3xl">👮</span>
            </div>
            <div className="text-4xl font-extrabold text-green-600 mb-2">{availableOfficers}/{officers.length}</div>
            <Badge className="bg-green-100 text-green-700 border-green-200 text-xs font-bold">
              Online
            </Badge>
          </Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ReportList reports={reports} />
          </div>
          <div className="lg:col-span-2">
            <MapView reports={reports} officers={officers} />
          </div>
        </div>
      </div>
    </div>
  )
}
