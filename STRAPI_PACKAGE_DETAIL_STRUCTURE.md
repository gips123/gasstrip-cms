# Struktur Strapi untuk Package Detail Page

Dokumen ini menjelaskan struktur Content Type yang harus dibuat di Strapi untuk halaman detail paket tour (`/booking/[id]`).

## Content Type: TourPackage (Collection Type)

TourPackage adalah **Collection Type** yang akan menyimpan data untuk setiap paket tour.

### Field Structure:

#### 1. Basic Information
   - **Title** (Text) - Judul paket
   - **Subtitle** (Text) - Subtitle paket (contoh: "3 Hari 2 Malam")
   - **Slug** (UID) - URL slug untuk routing (auto-generated dari Title)
   - **Location** (Text) - Lokasi destinasi
   - **Description** (Rich text) - Deskripsi lengkap paket

#### 2. Pricing & Rating
   - **Price** (Number - Decimal) - Harga paket
   - **OriginalPrice** (Number - Decimal) - Harga asli sebelum diskon
   - **Discount** (Number - Integer) - Persentase diskon
   - **Rating** (Number - Decimal) - Rating rata-rata (0-5)
   - **TotalReviews** (Number - Integer) - Total jumlah review

#### 3. Package Details
   - **Duration** (Text) - Durasi paket (contoh: "3 Hari 2 Malam")
   - **GroupSize** (Text) - Ukuran grup (contoh: "2-8 Orang")
   - **MinGroupSize** (Number - Integer) - Minimum jumlah peserta
   - **MaxGroupSize** (Number - Integer) - Maksimum jumlah peserta

#### 4. Hero Section (Component - Single)
   - **HeroImages** (Media - Multiple) - Array gambar untuk hero slider
   - **Highlights** (Component - Repeatable) - Daftar highlight paket
     - **Text** (Text) - Teks highlight

#### 5. Gallery (Component - Repeatable)
   - **Order** (Number - Integer) - Urutan tampil
   - **Image** (Media - Single) - Gambar gallery
   - **Title** (Text) - Judul gambar
   - **Description** (Text - Long text) - Deskripsi gambar
   - **AltText** (Text) - Alternative text untuk aksesibilitas

#### 6. Itinerary (Component - Repeatable)
   - **Day** (Number - Integer) - Nomor hari
   - **Title** (Text) - Judul hari
   - **Date** (Text) - Label tanggal (contoh: "Hari 1")
   - **Activities** (Component - Repeatable) - Daftar aktivitas
     - **Time** (Time) - Waktu aktivitas
     - **Title** (Text) - Judul aktivitas
     - **Description** (Text - Long text) - Deskripsi aktivitas
     - **Location** (Text) - Lokasi aktivitas
     - **Duration** (Text) - Durasi aktivitas

#### 7. Inclusion (Component - Single)
   - **InclusionCategories** (Component - Repeatable) - Kategori inclusion
     - **Icon** (Text) - Nama icon (Car, Utensils, MapPin, Shield, dll)
     - **Title** (Text) - Judul kategori
     - **Items** (Component - Repeatable) - Daftar item
       - **Text** (Text) - Teks item
   - **Exclusions** (Component - Repeatable) - Daftar exclusion
     - **Text** (Text) - Teks exclusion
   - **ImportantNotes** (Component - Repeatable) - Catatan penting
     - **Text** (Text) - Teks catatan

#### 8. Reviews (Component - Repeatable)
   - **User** (Component - Single) - Data user reviewer
     - **Name** (Text) - Nama reviewer
     - **Avatar** (Media - Single) - Foto profil
     - **Location** (Text) - Lokasi reviewer
   - **Rating** (Number - Integer) - Rating (1-5)
   - **Date** (Date) - Tanggal review
   - **Title** (Text) - Judul review
   - **Content** (Text - Long text) - Isi review
   - **Helpful** (Number - Integer) - Jumlah "membantu"
   - **Verified** (Boolean) - Apakah review terverifikasi

#### 9. Recommendations (Relation - Many-to-Many)
   - **RelatedPackages** (Relation) - Paket-paket yang direkomendasikan
   - Atau bisa menggunakan field **IsRecommended** (Boolean) di TourPackage

#### 10. Metadata
   - **IsPopular** (Boolean) - Apakah paket populer
   - **IsFeatured** (Boolean) - Apakah paket featured
   - **Status** (Enumeration) - Status paket (Draft, Published, Archived)

---

## Langkah-langkah Setup di Strapi:

### 1. Buat Components

#### Component: `package.hero-section`
```
- HeroImages (Media - Multiple)
- Highlights (Component - Repeatable)
  - Text (Text)
```

#### Component: `package.highlight`
```
- Text (Text)
```

#### Component: `package.gallery-item`
```
- Order (Number - Integer)
- Image (Media - Single)
- Title (Text)
- Description (Long text)
- AltText (Text)
```

#### Component: `package.itinerary-day`
```
- Day (Number - Integer)
- Title (Text)
- Date (Text)
- Activities (Component - Repeatable)
```

#### Component: `package.activity`
```
- Time (Time)
- Title (Text)
- Description (Long text)
- Location (Text)
- Duration (Text)
```

#### Component: `package.inclusion-category`
```
- Icon (Text)
- Title (Text)
- Items (Component - Repeatable)
```

#### Component: `package.inclusion-item`
```
- Text (Text)
```

#### Component: `package.exclusion-item`
```
- Text (Text)
```

#### Component: `package.important-note`
```
- Text (Text)
```

#### Component: `package.inclusion`
```
- InclusionCategories (Component - Repeatable) → package.inclusion-category
- Exclusions (Component - Repeatable) → package.exclusion-item
- ImportantNotes (Component - Repeatable) → package.important-note
```

#### Component: `package.review-user`
```
- Name (Text)
- Avatar (Media - Single)
- Location (Text)
```

#### Component: `package.review`
```
- User (Component - Single) → package.review-user
- Rating (Number - Integer)
- Date (Date)
- Title (Text)
- Content (Long text)
- Helpful (Number - Integer)
- Verified (Boolean)
```

### 2. Buat Collection Type: TourPackage

1. Go to **Content-Type Builder**
2. Click **Create new collection type**
3. Name: `TourPackage`
4. Add fields:

**Basic Fields:**
- **Title** (Text) - Required
- **Subtitle** (Text)
- **Slug** (UID) - Required, Target field: Title
- **Location** (Text) - Required
- **Description** (Rich text) - Required

**Pricing & Rating:**
- **Price** (Number - Decimal) - Required
- **OriginalPrice** (Number - Decimal)
- **Discount** (Number - Integer)
- **Rating** (Number - Decimal) - Default: 0
- **TotalReviews** (Number - Integer) - Default: 0

**Package Details:**
- **Duration** (Text) - Required
- **GroupSize** (Text) - Required
- **MinGroupSize** (Number - Integer) - Default: 1
- **MaxGroupSize** (Number - Integer) - Default: 8

**Sections:**
- **HeroSection** (Component - Single) → `package.hero-section`
- **Gallery** (Component - Repeatable) → `package.gallery-item`
- **Itinerary** (Component - Repeatable) → `package.itinerary-day`
- **Inclusion** (Component - Single) → `package.inclusion`
- **Reviews** (Component - Repeatable) → `package.review`

**Relations:**
- **RelatedPackages** (Relation - Many-to-Many) → TourPackage (self-relation)

**Metadata:**
- **IsPopular** (Boolean) - Default: false
- **IsFeatured** (Boolean) - Default: false
- **Status** (Enumeration) - Values: Draft, Published, Archived - Default: Draft

---

## Contoh Data Entry:

### Basic Information:
```json
{
  "Title": "Paket Petualangan Bali",
  "Subtitle": "3 Hari 2 Malam",
  "Slug": "paket-petualangan-bali",
  "Location": "Bali, Indonesia",
  "Description": "Rasakan keajaiban Bali dengan paket petualangan 3 hari yang telah kami kurasi dengan hati-hati..."
}
```

### Pricing & Rating:
```json
{
  "Price": 6188000,
  "OriginalPrice": 7500000,
  "Discount": 17,
  "Rating": 4.8,
  "TotalReviews": 124
}
```

### Package Details:
```json
{
  "Duration": "3 Hari 2 Malam",
  "GroupSize": "2-8 Orang",
  "MinGroupSize": 2,
  "MaxGroupSize": 8
}
```

### Hero Section:
```json
{
  "HeroSection": {
    "HeroImages": [upload multiple images],
    "Highlights": [
      { "Text": "Kunjungi Pura Tanah Lot" },
      { "Text": "Jelajahi Teras Sawah Ubud" },
      { "Text": "Matahari Terbenam di Pantai Jimbaran" },
      { "Text": "Kelas Memasak Tradisional Bali" }
    ]
  }
}
```

### Gallery:
```json
{
  "Gallery": [
    {
      "Order": 1,
      "Image": [upload image],
      "Title": "Pantai Kuta",
      "Description": "Pemandangan pantai yang menakjubkan di Kuta, Bali",
      "AltText": "Bali Beach View"
    },
    {
      "Order": 2,
      "Image": [upload image],
      "Title": "Gunung Bromo",
      "Description": "Sunrise yang spektakuler di Gunung Bromo",
      "AltText": "Mount Bromo"
    }
  ]
}
```

### Itinerary:
```json
{
  "Itinerary": [
    {
      "Day": 1,
      "Title": "Kedatangan & Eksplorasi Ubud",
      "Date": "Hari 1",
      "Activities": [
        {
          "Time": "08:00",
          "Title": "Penjemputan Hotel",
          "Description": "Penjemputan dari hotel Anda di area Denpasar atau Sanur",
          "Location": "Denpasar/Sanur",
          "Duration": "30 menit"
        },
        {
          "Time": "09:00",
          "Title": "Kunjungi Pura Tanah Lot",
          "Description": "Jelajahi pura laut ikonik dan saksikan pemandangan laut yang menakjubkan",
          "Location": "Tanah Lot, Tabanan",
          "Duration": "2 jam"
        }
      ]
    }
  ]
}
```

### Inclusion:
```json
{
  "Inclusion": {
    "InclusionCategories": [
      {
        "Icon": "Car",
        "Title": "Transportasi",
        "Items": [
          { "Text": "Kendaraan ber-AC" },
          { "Text": "Sopir profesional" },
          { "Text": "Bahan bakar dan tol" },
          { "Text": "Transfer bandara" }
        ]
      },
      {
        "Icon": "Utensils",
        "Title": "Makanan",
        "Items": [
          { "Text": "Sarapan harian" },
          { "Text": "Makan siang tradisional Bali" }
        ]
      }
    ],
    "Exclusions": [
      { "Text": "Tiket pesawat internasional" },
      { "Text": "Pengeluaran pribadi" },
      { "Text": "Aktivitas opsional" }
    ],
    "ImportantNotes": [
      { "Text": "Harap bawa sepatu jalan yang nyaman dan pakaian ringan" },
      { "Text": "Kamera dan barang pribadi menjadi tanggung jawab Anda" }
    ]
  }
}
```

### Reviews:
```json
{
  "Reviews": [
    {
      "User": {
        "Name": "Sarah Johnson",
        "Avatar": [upload image],
        "Location": "New York, USA"
      },
      "Rating": 5,
      "Date": "2024-01-15",
      "Title": "Pengalaman Bali yang Menakjubkan!",
      "Content": "Tur ini melampaui semua harapan saya...",
      "Helpful": 12,
      "Verified": true
    }
  ]
}
```

### Recommendations:
```json
{
  "RelatedPackages": [relation to other TourPackage entries]
}
```

---

## API Endpoints yang Digunakan:

Aplikasi akan memanggil endpoint berikut untuk mengambil data Package Detail:

1. `GET /api/tour-packages?filters[slug][$eq]=paket-petualangan-bali&populate=*`
   - Atau menggunakan ID: `GET /api/tour-packages/{id}?populate=*`

Untuk populate spesifik:
- `GET /api/tour-packages/{id}?populate[HeroSection][populate]=*`
- `GET /api/tour-packages/{id}?populate[Gallery][populate]=*`
- `GET /api/tour-packages/{id}?populate[Itinerary][populate][Activities][populate]=*`
- `GET /api/tour-packages/{id}?populate[Inclusion][populate]=*`
- `GET /api/tour-packages/{id}?populate[Reviews][populate]=*`
- `GET /api/tour-packages/{id}?populate[RelatedPackages][populate]=*`

---

## Icon Names yang Didukung:

Untuk field **Icon** di InclusionCategories, gunakan nama berikut:
- `Car` - Transportasi
- `Utensils` - Makanan
- `MapPin` - Aktivitas & Tiket
- `Shield` - Keamanan & Dukungan
- `Wifi` - Internet/WiFi
- `Clock` - Waktu
- `Users` - Grup/Orang

Icon akan otomatis di-mapping ke komponen Lucide React yang sesuai.

---

## Catatan Penting:

1. **Slug** harus unik dan digunakan untuk routing URL (`/booking/[slug]`)
2. **HeroImages** minimal 1 gambar, disarankan 3-5 gambar untuk slider
3. **Gallery** bisa banyak gambar (15+ untuk gallery lengkap)
4. **Itinerary** harus diurutkan berdasarkan Day
5. **Activities** dalam itinerary harus diurutkan berdasarkan Time
6. **Reviews** bisa ditambahkan secara dinamis atau statis
7. **RelatedPackages** untuk recommendations, pilih paket lain yang relevan
8. Setelah membuat structure, jangan lupa **Save** dan **Publish** entry-nya
9. Pastikan semua field **required** atau berikan default value
10. Untuk **Rating** dan **TotalReviews**, bisa dihitung otomatis dari Reviews atau diisi manual

---

## Struktur Data yang Dikembalikan:

Response dari API akan memiliki struktur seperti ini:

```json
{
  "data": {
    "id": 1,
    "documentId": "...",
    "Title": "Paket Petualangan Bali",
    "Subtitle": "3 Hari 2 Malam",
    "Slug": "paket-petualangan-bali",
    "Location": "Bali, Indonesia",
    "Description": "...",
    "Price": 6188000,
    "OriginalPrice": 7500000,
    "Discount": 17,
    "Rating": 4.8,
    "TotalReviews": 124,
    "Duration": "3 Hari 2 Malam",
    "GroupSize": "2-8 Orang",
    "MinGroupSize": 2,
    "MaxGroupSize": 8,
    "HeroSection": {
      "HeroImages": [...],
      "Highlights": [...]
    },
    "Gallery": [...],
    "Itinerary": [...],
    "Inclusion": {...},
    "Reviews": [...],
    "RelatedPackages": [...],
    "IsPopular": true,
    "IsFeatured": false,
    "Status": "Published"
  }
}
```

---

## Tips untuk Setup:

1. **Gunakan Media Library** untuk mengelola semua gambar
2. **Buat template** untuk struktur data yang konsisten
3. **Validasi data** sebelum publish
4. **Test API endpoints** setelah setup
5. **Gunakan populate** dengan benar untuk nested data
6. **Backup data** sebelum melakukan perubahan besar

