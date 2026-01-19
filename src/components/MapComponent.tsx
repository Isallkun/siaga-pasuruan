'use client'

import { useEffect, useState } from 'react'

interface MapComponentProps {
  center?: { lat: number; lng: number }
  zoom?: number
  onClick?: (lat: number, lng: number) => void
  markers?: Array<{ lat: number; lng: number; title: string; desc?: string; type?: string }>
}

export default function MapComponent({ 
  center = { lat: -7.6453, lng: 112.9075 }, 
  zoom = 12,
  onClick,
  markers = []
}: MapComponentProps) {
  const [mounted, setMounted] = useState(false)
  const [Map, setMap] = useState<any>(null)
  const [L, setL] = useState<any>(null)
  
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
        Popup: reactLeaflet.Popup,
        useMapEvents: reactLeaflet.useMapEvents
      })
      setL(leaflet.default)
    })
  }, [])
  
  if (!mounted || !Map || !L) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto mb-4"></div>
          <p className="text-slate-600 text-sm">Memuat peta...</p>
        </div>
      </div>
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
  
  // Component untuk handle click events
  function MapClickHandler() {
    Map.useMapEvents({
      click: (e: any) => {
        if (onClick) {
          onClick(e.latlng.lat, e.latlng.lng)
        }
      }
    })
    return null
  }
  
  // Default markers jika tidak ada yang diberikan
  const defaultMarkers = markers.length === 0 ? [
    { lat: -7.6453, lng: 112.9075, type: 'darurat', title: 'Kebakaran Lahan - Pandaan', desc: 'Tim Damkar sedang menuju lokasi' },
    { lat: -7.6500, lng: 112.9200, type: 'umum', title: 'Pohon Tumbang - Beji', desc: 'Penanganan oleh DLH' },
    { lat: -7.6400, lng: 112.8950, type: 'darurat', title: 'Kecelakaan - Bangil', desc: 'Ambulans dalam perjalanan' },
  ] : markers
  
  return (
    <Map.MapContainer
      center={[center.lat, center.lng]}
      zoom={zoom}
      style={{ width: '100%', height: '100%' }}
      className="rounded-lg"
    >
      <Map.TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {onClick && <MapClickHandler />}
      
      {defaultMarkers.map((marker, index) => (
        <Map.Marker
          key={index}
          position={[marker.lat, marker.lng]}
          icon={marker.type === 'darurat' ? redIcon : marker.type === 'umum' ? blueIcon : greenIcon}
        >
          <Map.Popup>
            <div className="p-2 min-w-[200px]">
              <h3 className="font-bold text-sm mb-1 text-slate-900">{marker.title}</h3>
              {marker.desc && <p className="text-xs text-slate-600">{marker.desc}</p>}
              {marker.type && (
                <div className="mt-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    marker.type === 'darurat' 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {marker.type.toUpperCase()}
                  </span>
                </div>
              )}
            </div>
          </Map.Popup>
        </Map.Marker>
      ))}
    </Map.MapContainer>
  )
}
