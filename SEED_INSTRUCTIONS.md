# Cara Menjalankan Seed Data Tour Packages

## Metode 1: Melalui Strapi Console (Recommended)

1. **Pastikan Strapi server sudah berjalan:**
   ```bash
   npm run develop
   ```

2. **Buka terminal baru** (jangan tutup terminal yang menjalankan Strapi)

3. **Jalankan Strapi console:**
   ```bash
   npm run console
   ```

4. **Copy-paste seluruh isi file `scripts/seed-tour-packages.js`** ke console

5. **Tekan Enter** dan tunggu hingga selesai

6. Anda akan melihat output seperti:
   ```
   🌱 Starting seed for Tour Packages...
   ✅ Created: Paket Petualangan Bali (paket-petualangan-bali)
   ✅ Created: Petualangan Gunung Bromo (petualangan-gunung-bromo)
   ✅ Created: Eksplorasi Yogyakarta & Borobudur (eksplorasi-yogyakarta-borobudur)
   ✅ Set up relations between packages
   🎉 Successfully seeded 3 tour packages!
   ```

## Metode 2: Manual melalui Admin Panel

1. Buka Strapi Admin Panel: http://localhost:1337/admin
2. Masuk ke **Content Manager** > **Tour Package**
3. Klik **Create new entry**
4. Isi data sesuai dengan struktur yang ada

## Verifikasi Data

Setelah seed selesai, verifikasi data dengan:

1. **Melalui Admin Panel:**
   - Buka http://localhost:1337/admin
   - Masuk ke **Content Manager** > **Tour Package**
   - Anda akan melihat 3 paket tour

2. **Melalui API:**
   ```bash
   # Get all packages
   curl http://localhost:1337/api/tour-packages?populate=*
   
   # Get package by slug
   curl "http://localhost:1337/api/tour-packages?filters[slug][$eq]=paket-petualangan-bali&populate=*"
   ```

## Catatan Penting

⚠️ **Gambar perlu di-upload manual:**
- HeroSection.HeroImages (multiple images untuk slider)
- Gallery[].Image (satu per item gallery)
- Reviews[].User.Avatar (optional, untuk foto profil reviewer)

Setelah seed berhasil, buka Admin Panel dan upload gambar untuk setiap entry.

## Troubleshooting

Jika script error atau data tidak muncul:

1. Pastikan Strapi server sudah berjalan
2. Pastikan collection type Tour Package sudah dibuat
3. Pastikan semua components sudah dibuat
4. Cek console untuk error messages
5. Jika sudah ada data, hapus dulu sebelum re-seed

