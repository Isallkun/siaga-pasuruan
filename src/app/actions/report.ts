'use server'

import { prisma } from '@/lib/prisma'
import { classifyReport } from '@/lib/classification'
import { Report } from '@prisma/client'

export async function createReport(data: {
  title: string
  description: string
  lat: number
  lng: number
  reportCategory?: string
  incidentDate?: string
  locationDetail?: string
  targetOPD?: string
  reportType?: string
  attachmentFile?: File | null
  reporterName?: string
  reporterEmail?: string
  reporterPhone?: string
  reporterGender?: string
  reporterBirthDate?: string
  reporterAddress?: string
}) {
  if (!data.title || !data.description) {
    return { success: false, error: 'Judul dan deskripsi harus diisi' }
  }
  
  if (!data.lat || !data.lng) {
    return { success: false, error: 'Lokasi diperlukan' }
  }
  
  const { category, priority } = classifyReport(data.description)
  
  try {
    // TODO: Handle file upload to storage (e.g., AWS S3, Cloudinary, etc.)
    // For now, we'll just store the filename
    const attachmentUrl = data.attachmentFile ? data.attachmentFile.name : null
    
    const report = await prisma.report.create({
      data: {
        title: data.title,
        description: data.description,
        lat: data.lat,
        lng: data.lng,
        category,
        priority,
        reportCategory: data.reportCategory,
        incidentDate: data.incidentDate ? new Date(data.incidentDate) : null,
        locationDetail: data.locationDetail,
        targetOPD: data.targetOPD,
        reportType: data.reportType,
        attachmentUrl,
        reporterName: data.reporterName,
        reporterEmail: data.reporterEmail,
        reporterPhone: data.reporterPhone,
        reporterGender: data.reporterGender,
        reporterBirthDate: data.reporterBirthDate ? new Date(data.reporterBirthDate) : null,
        reporterAddress: data.reporterAddress,
      }
    })
    
    return { success: true, report }
  } catch (error) {
    console.error('Error creating report:', error)
    return { success: false, error: 'Gagal membuat laporan' }
  }
}

export async function getReports(): Promise<{ success: boolean; reports?: Report[]; error?: string }> {
  try {
    const reports = await prisma.report.findMany({
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' }
      ]
    })
    return { success: true, reports }
  } catch (error) {
    return { success: false, error: 'Gagal mengambil laporan' }
  }
}
