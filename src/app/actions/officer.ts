'use server'

import { prisma } from '@/lib/prisma'
import { Officer } from '@prisma/client'

export async function getOfficers(): Promise<{ success: boolean; officers?: Officer[]; error?: string }> {
  try {
    const officers = await prisma.officer.findMany({
      where: { isAvailable: true }
    })
    return { success: true, officers }
  } catch (error) {
    return { success: false, error: 'Gagal mengambil data petugas' }
  }
}

export async function updateOfficerLocation(
  officerId: string,
  lat: number,
  lng: number
) {
  try {
    const officer = await prisma.officer.update({
      where: { id: officerId },
      data: {
        currentLat: lat,
        currentLng: lng
      }
    })
    return { success: true, officer }
  } catch (error) {
    return { success: false, error: 'Gagal memperbarui lokasi petugas' }
  }
}
