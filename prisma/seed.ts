import { PrismaClient, Category, Priority, Status } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.report.deleteMany()
  await prisma.officer.deleteMany()

  const reports = await prisma.report.createMany({
    data: [
      {
        title: 'Kecelakaan Lalu Lintas di Jl. Raya Surabaya',
        description: 'Terjadi kecelakaan antara motor dan mobil. Ada korban luka ringan.',
        category: Category.DARURAT,
        priority: Priority.CRITICAL,
        lat: -7.6453,
        lng: 112.9075,
        status: Status.PENDING,
      },
      {
        title: 'Kebakaran Rumah di Perumahan Griya Asri',
        description: 'Kebakaran di rumah warga, api sudah membesar. Butuh bantuan segera!',
        category: Category.DARURAT,
        priority: Priority.CRITICAL,
        lat: -7.6423,
        lng: 112.9105,
        status: Status.ON_PROGRESS,
      },
      {
        title: 'Banjir di Kelurahan Bugulkidul',
        description: 'Banjir setinggi 50cm menggenangi pemukiman warga',
        category: Category.DARURAT,
        priority: Priority.CRITICAL,
        lat: -7.6483,
        lng: 112.9045,
        status: Status.PENDING,
      },
      {
        title: 'Pohon Tumbang Menghalangi Jalan',
        description: 'Pohon tumbang di Jl. Veteran menghalangi akses jalan',
        category: Category.DARURAT,
        priority: Priority.CRITICAL,
        lat: -7.6403,
        lng: 112.9125,
        status: Status.RESOLVED,
      },
      {
        title: 'Lampu Jalan Mati',
        description: 'Lampu jalan di Jl. Pahlawan mati sejak 3 hari yang lalu',
        category: Category.UMUM,
        priority: Priority.NORMAL,
        lat: -7.6473,
        lng: 112.9085,
        status: Status.PENDING,
      },
      {
        title: 'Jalan Berlubang',
        description: 'Jalan berlubang besar di depan pasar tradisional',
        category: Category.UMUM,
        priority: Priority.NORMAL,
        lat: -7.6443,
        lng: 112.9095,
        status: Status.PENDING,
      },
      {
        title: 'Sampah Menumpuk',
        description: 'Sampah tidak diangkut selama seminggu di TPS Kelurahan',
        category: Category.UMUM,
        priority: Priority.NORMAL,
        lat: -7.6463,
        lng: 112.9065,
        status: Status.ON_PROGRESS,
      },
    ],
  })

  const officers = await prisma.officer.createMany({
    data: [
      {
        name: 'Budi Santoso',
        currentLat: -7.6400,
        currentLng: 112.9050,
        isAvailable: true,
      },
      {
        name: 'Siti Aminah',
        currentLat: -7.6480,
        currentLng: 112.9100,
        isAvailable: true,
      },
      {
        name: 'Ahmad Yani',
        currentLat: -7.6430,
        currentLng: 112.9080,
        isAvailable: true,
      },
    ],
  })

  console.log('Database seeded successfully!')
  console.log(`Created ${reports.count} reports`)
  console.log(`Created ${officers.count} officers`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
