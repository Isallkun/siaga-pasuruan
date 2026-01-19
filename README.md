# SIAGA PASURUAN

Sistem Informasi & Aduan Gawat Darurat Pasuruan

## Setup

1. Install dependencies:
```bash
npm install
```

2. Setup database PostgreSQL dan update `.env`:
```
DATABASE_URL="postgresql://username:password@localhost:5432/siaga_pasuruan?schema=public"
```

3. Generate Prisma Client:
```bash
npx prisma generate
```

4. Run migrations:
```bash
npx prisma db push
```

5. Seed database:
```bash
npm run db:seed
```

6. Run development server:
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## Fitur

- Form pengaduan multi-step dengan validasi lengkap:
  - **Slide 1 - Form Aduan**: Kategori, judul, isi aduan, tanggal kejadian, lokasi interaktif dengan peta, OPD tujuan, jenis aduan, dan upload lampiran (gambar/PDF/video max 5MB)
  - **Slide 2 - Data Diri**: Nama, email, nomor handphone, jenis kelamin, tanggal lahir, dan alamat lengkap
- Peta interaktif untuk menentukan lokasi kejadian dengan klik
- Upload file lampiran dengan validasi tipe dan ukuran
- Klasifikasi otomatis laporan darurat berdasarkan kata kunci
- Dashboard real-time dengan peta interaktif
- Simulasi tracking petugas menuju lokasi kejadian
- Interface mobile-friendly

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Prisma + PostgreSQL
- Tailwind CSS
- Shadcn/UI
- React-Leaflet
