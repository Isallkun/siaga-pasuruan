'use client'

import { useEffect, useState } from 'react'
import { Report, Officer } from '@prisma/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface MapViewProps {
  reports: Report[]
  officers: Officer[]
}

export default function MapView({ reports, officers }: MapViewProps) {
  const [mounted, setMounted] = useState(false)
  const [simulationActive, setSimulationActive] = useState(false)
  const [Map, setMap] = useState<any>(null)
  const [L, setL] = useState<any>(null)
  const [simulatedOfficers, setSimulatedOfficers] = useState<Officer[]>([])
  
  useEffect(() => {
    setMounted(true)
    
    Promise.all([
      import('react-leaflet'),
      import('leaflet')
    ]).then(([reactLeaflet, leaflet]) => {
      setMap({
        MapContainer: reactLeaflet.MapContainer,
        TileLayer: reactLeaflet.TileLayer,
        Marker: reactLeaflet.Marker,
        Popup: reactLeaflet.Popup
      })
      setL(leaflet.default)
    })
  }, [])
  
  useEffect(() => {
    setSimulatedOfficers(officers)
  }, [officers])
  
  useEffect(() => {
    if (!simulationActive || reports.length === 0) return
    
    const emergencyReports = reports.filter(r => r.category === 'DARURAT')
    if (emergencyReports.length === 0) return
    
    const targetReport = emergencyReports[0]
    
    const interval = setInterval(() => {
      setSimulatedOfficers(prev => 
        prev.map(officer => {
          const latDiff = targetReport.lat - officer.currentLat
          const lngDiff = targetReport.lng - officer.currentLng
          const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff)
          
          if (distance < 0.001) return officer
          
          const step = 0.0005
          const newLat = officer.currentLat + (latDiff / distance) * step
          const newLng = officer.currentLng + (lngDiff / distance) * step
          
          return {
            ...officer,
            currentLat: newLat,
            currentLng: newLng
          }
        })
      )
    }, 1000)
    
    return () => clearInterval(interval)
  }, [simulationActive, reports])
  
  const startSimulation = () => {
    setSimulationActive(!simulationActive)
  }
  
  if (!mounted || !Map || !L) {
    return (
      <Card className="bg-white border-slate-200 shadow-md rounded-lg">
        <CardContent className="p-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto mb-4"></div>
            <p className="text-slate-600">Memuat peta...</p>
          </div>
        </CardContent>
      </Card>
    )
  }
  
  const redIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  })
  
  const blueIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  })
  
  const greenIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  })
  
  const center: [number, number] = reports.length > 0 
    ? [reports[0].lat, reports[0].lng]
    : [-7.6453, 112.9075]
  
  return (
    <Card className="bg-white border-slate-200 shadow-md rounded-lg overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between border-b border-slate-200 bg-gradient-to-r from-blue-50 to-cyan-50 p-6">
        <CardTitle className="text-slate-900 font-bold">Peta Kejadian Real-time</CardTitle>
        <Button 
          onClick={startSimulation} 
          size="sm"
          className={cn(
            "font-bold text-sm",
            simulationActive 
              ? "bg-green-600 hover:bg-green-700 text-white" 
              : "bg-blue-700 hover:bg-blue-800 text-white"
          )}
        >
          {simulationActive ? '● Simulasi Aktif' : 'Mulai Simulasi'}
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="h-[calc(100vh-320px)]">
          <Map.MapContainer
            center={center}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
            className="z-0"
          >
            <Map.TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            
            {reports.map((report) => (
              <Map.Marker
                key={report.id}
                position={[report.lat, report.lng]}
                icon={report.category === 'DARURAT' ? redIcon : blueIcon}
              >
                <Map.Popup>
                  <div className="p-3 min-w-[250px]">
                    <h3 className="font-bold text-base mb-2 text-slate-900">{report.title}</h3>
                    <p className="text-sm mb-3 text-slate-600">{report.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Kategori:</span>
                        <span className="font-bold text-slate-900">{report.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Prioritas:</span>
                        <span className={cn(
                          "font-bold",
                          report.priority === 'CRITICAL' ? "text-red-600" : "text-blue-600"
                        )}>{report.priority}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Status:</span>
                        <span className="font-bold text-slate-900">{report.status}</span>
                      </div>
                    </div>
                  </div>
                </Map.Popup>
              </Map.Marker>
            ))}
            
            {simulatedOfficers.map((officer) => {
              const emergencyReports = reports.filter(r => r.category === 'DARURAT')
              let isNearIncident = false
              
              if (emergencyReports.length > 0) {
                const targetReport = emergencyReports[0]
                const latDiff = targetReport.lat - officer.currentLat
                const lngDiff = targetReport.lng - officer.currentLng
                const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff)
                isNearIncident = distance < 0.01
              }
              
              return (
                <Map.Marker
                  key={officer.id}
                  position={[officer.currentLat, officer.currentLng]}
                  icon={greenIcon}
                >
                  <Map.Popup>
                    <div className="p-3 min-w-[200px]">
                      <h3 className="font-bold text-base text-slate-900">👮 {officer.name}</h3>
                      <div className="mt-3 text-sm space-y-1">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Status:</span>
                          <span className="font-bold text-slate-900">
                            {officer.isAvailable ? 'Tersedia' : 'Sibuk'}
                          </span>
                        </div>
                        {isNearIncident && (
                          <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-green-700 font-bold text-xs">
                            ✓ Dekat dengan lokasi kejadian
                          </div>
                        )}
                      </div>
                    </div>
                  </Map.Popup>
                </Map.Marker>
              )
            })}
          </Map.MapContainer>
        </div>
      </CardContent>
    </Card>
  )
}
