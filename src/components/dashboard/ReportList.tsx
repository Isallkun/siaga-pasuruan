import { Report } from '@prisma/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ReportListProps {
  reports: Report[]
}

export default function ReportList({ reports }: ReportListProps) {
  return (
    <Card className="overflow-hidden bg-white border-slate-200 shadow-md rounded-lg">
      <CardHeader className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-cyan-50 p-6">
        <div className="flex items-center justify-between">
          <CardTitle className="text-slate-900 font-bold">Daftar Laporan</CardTitle>
          <Badge className="bg-blue-100 text-blue-700 border-blue-200 font-bold">
            {reports.length} Total
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-y-auto max-h-[calc(100vh-320px)]">
          {reports.map((report) => (
            <div
              key={report.id}
              className={cn(
                "p-6 border-b border-slate-200 hover:bg-slate-50 transition-colors",
                report.priority === 'CRITICAL' && "bg-red-50 border-l-4 border-l-red-600 animate-pulse"
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-slate-900 text-base">{report.title}</h3>
                <Badge 
                  className={cn(
                    "text-xs font-bold",
                    report.priority === 'CRITICAL' 
                      ? "bg-red-100 text-red-700 border-red-200" 
                      : "bg-blue-100 text-blue-700 border-blue-200"
                  )}
                >
                  {report.category}
                </Badge>
              </div>
              
              <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                {report.description}
              </p>
              
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-slate-500 font-mono">
                  📍 {report.lat.toFixed(4)}, {report.lng.toFixed(4)}
                </span>
                <span className="text-slate-500 font-semibold">
                  {new Date(report.createdAt).toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Badge 
                  className={cn(
                    "text-xs font-bold",
                    report.status === 'PENDING' && "bg-yellow-100 text-yellow-700 border-yellow-200",
                    report.status === 'ON_PROGRESS' && "bg-blue-100 text-blue-700 border-blue-200",
                    report.status === 'RESOLVED' && "bg-green-100 text-green-700 border-green-200"
                  )}
                >
                  {report.status}
                </Badge>
                {report.priority === 'CRITICAL' && (
                  <Badge className="bg-red-100 text-red-700 border-red-200 text-xs font-bold">
                    PRIORITAS TINGGI
                  </Badge>
                )}
              </div>
            </div>
          ))}
          
          {reports.length === 0 && (
            <div className="p-16 text-center text-slate-500">
              <div className="text-5xl mb-4">📭</div>
              <p className="font-semibold">Belum ada laporan</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
