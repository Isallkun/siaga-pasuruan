import { Category, Priority } from '@prisma/client'

const EMERGENCY_KEYWORDS = ['kecelakaan', 'kebakaran', 'banjir', 'pohon tumbang']

export function classifyReport(description: string): {
  category: Category
  priority: Priority
} {
  const descriptionLower = description.toLowerCase()
  const isEmergency = EMERGENCY_KEYWORDS.some(keyword => 
    descriptionLower.includes(keyword)
  )
  
  return {
    category: isEmergency ? Category.DARURAT : Category.UMUM,
    priority: isEmergency ? Priority.CRITICAL : Priority.NORMAL
  }
}
