# Tour Package API Documentation

Dokumentasi lengkap struktur data Tour Package untuk Frontend Development dan Chatbot Integration.

## API Endpoints

### Get All Tour Packages
```
GET /api/tour-packages?populate=*
```

### Get Tour Package by ID
```
GET /api/tour-packages/{id}?populate=*
```

### Get Tour Package by Slug
```
GET /api/tour-packages?filters[slug][$eq]={slug}&populate=*
```

### Get Published Tour Packages Only
```
GET /api/tour-packages?filters[Status][$eq]=Published&populate=*
```

### Get Popular Tour Packages
```
GET /api/tour-packages?filters[IsPopular][$eq]=true&populate=*
```

### Get Featured Tour Packages
```
GET /api/tour-packages?filters[IsFeatured][$eq]=true&populate=*
```

---

## Struktur Data Lengkap

### Tour Package Object

```typescript
interface TourPackage {
  id: number;
  documentId: string;
  
  // Basic Information
  Title: string;                    // Required
  Subtitle?: string;
  Slug: string;                      // Required, unique
  Location: string;                  // Required
  Description: string;               // Required, Rich text (HTML)
  
  // Pricing & Rating
  Price: number;                     // Required, Decimal
  OriginalPrice?: number;            // Decimal
  Discount?: number;                 // Integer (percentage)
  Rating: number;                   // Decimal, 0-5, default: 0
  TotalReviews: number;             // Integer, default: 0
  
  // Package Details
  Duration: string;                 // Required, e.g. "3 Hari 2 Malam"
  GroupSize: string;                // Required, e.g. "2-8 Orang"
  MinGroupSize: number;             // Integer, default: 1
  MaxGroupSize: number;             // Integer, default: 8
  
  // Sections (Components)
  HeroSection?: HeroSection;
  Gallery?: GalleryItem[];
  Itinerary?: ItineraryDay[];
  Inclusion?: Inclusion;
  Reviews?: Review[];
  
  // Relations
  RelatedPackages?: TourPackage[];  // Many-to-many self-relation
  
  // Metadata
  IsPopular: boolean;               // default: false
  IsFeatured: boolean;              // default: false
  Status: "Draft" | "Published" | "Archived";  // default: "Draft"
  
  // Timestamps
  createdAt: string;                // ISO 8601 date string
  updatedAt: string;                // ISO 8601 date string
  publishedAt?: string;             // ISO 8601 date string
}
```

---

## Component Structures

### HeroSection

```typescript
interface HeroSection {
  id: number;
  HeroImages: MediaFile[];          // Multiple images
  Highlights: Highlight[];
}

interface Highlight {
  id: number;
  Text: string;                      // Required
}

interface MediaFile {
  id: number;
  name: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  formats?: {
    thumbnail?: MediaFormat;
    small?: MediaFormat;
    medium?: MediaFormat;
    large?: MediaFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string;
}

interface MediaFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  path?: string;
  url: string;
}
```

### GalleryItem

```typescript
interface GalleryItem {
  id: number;
  Order: number;                    // Required, for sorting
  Image: MediaFile;                 // Required, single image
  Title?: string;
  Description?: string;
  AltText?: string;
}
```

### ItineraryDay

```typescript
interface ItineraryDay {
  id: number;
  Day: number;                      // Required, day number
  Title: string;                    // Required
  Date?: string;                    // e.g. "Hari 1"
  Activities: Activity[];
}

interface Activity {
  id: number;
  Time?: string;                    // Format: "HH:mm:ss" (e.g. "08:00:00")
  Title: string;                    // Required
  Description?: string;
  Location?: string;
  Duration?: string;                // e.g. "2 jam", "30 menit"
}
```

### Inclusion

```typescript
interface Inclusion {
  id: number;
  InclusionCategories: InclusionCategory[];
  Exclusions: ExclusionItem[];
  ImportantNotes: ImportantNote[];
}

interface InclusionCategory {
  id: number;
  Icon: string;                     // Required, e.g. "Car", "Utensils", "MapPin", "Shield"
  Title: string;                    // Required
  Items: InclusionItem[];
}

interface InclusionItem {
  id: number;
  Text: string;                     // Required
}

interface ExclusionItem {
  id: number;
  Text: string;                     // Required
}

interface ImportantNote {
  id: number;
  Text: string;                     // Required
}
```

### Review

```typescript
interface Review {
  id: number;
  User: ReviewUser;                 // Required
  Rating: number;                   // Required, 1-5
  Date: string;                     // Required, ISO 8601 date string
  Title?: string;
  Content: string;                  // Required
  Helpful: number;                 // Integer, default: 0
  Verified: boolean;                // default: false
}

interface ReviewUser {
  id: number;
  Name: string;                     // Required
  Avatar?: MediaFile;
  Location?: string;
}
```

---

## Icon Names untuk Inclusion Categories

Icon yang didukung untuk field `InclusionCategory.Icon`:

- `Car` - Transportasi
- `Utensils` - Makanan
- `MapPin` - Aktivitas & Tiket
- `Shield` - Keamanan & Dukungan
- `Wifi` - Internet/WiFi
- `Clock` - Waktu
- `Users` - Grup/Orang

---

## Contoh Response API

### Get Single Tour Package

```json
{
  "data": {
    "id": 1,
    "documentId": "abc123",
    "Title": "Paket Petualangan Bali",
    "Subtitle": "3 Hari 2 Malam",
    "Slug": "paket-petualangan-bali",
    "Location": "Bali, Indonesia",
    "Description": "<p>Rasakan keajaiban Bali dengan paket petualangan 3 hari...</p>",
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
      "id": 1,
      "HeroImages": [
        {
          "id": 1,
          "name": "bali-hero-1.jpg",
          "url": "/uploads/bali_hero_1.jpg",
          "width": 1920,
          "height": 1080
        }
      ],
      "Highlights": [
        {
          "id": 1,
          "Text": "Kunjungi Pura Tanah Lot"
        },
        {
          "id": 2,
          "Text": "Jelajahi Teras Sawah Ubud"
        }
      ]
    },
    "Gallery": [
      {
        "id": 1,
        "Order": 1,
        "Image": {
          "id": 2,
          "name": "bali-gallery-1.jpg",
          "url": "/uploads/bali_gallery_1.jpg"
        },
        "Title": "Pantai Kuta",
        "Description": "Pemandangan pantai yang menakjubkan",
        "AltText": "Bali Beach View"
      }
    ],
    "Itinerary": [
      {
        "id": 1,
        "Day": 1,
        "Title": "Kedatangan & Eksplorasi Ubud",
        "Date": "Hari 1",
        "Activities": [
          {
            "id": 1,
            "Time": "08:00:00",
            "Title": "Penjemputan Hotel",
            "Description": "Penjemputan dari hotel Anda",
            "Location": "Denpasar/Sanur",
            "Duration": "30 menit"
          }
        ]
      }
    ],
    "Inclusion": {
      "id": 1,
      "InclusionCategories": [
        {
          "id": 1,
          "Icon": "Car",
          "Title": "Transportasi",
          "Items": [
            {
              "id": 1,
              "Text": "Kendaraan ber-AC"
            }
          ]
        }
      ],
      "Exclusions": [
        {
          "id": 1,
          "Text": "Tiket pesawat internasional"
        }
      ],
      "ImportantNotes": [
        {
          "id": 1,
          "Text": "Harap bawa sepatu jalan yang nyaman"
        }
      ]
    },
    "Reviews": [
      {
        "id": 1,
        "User": {
          "id": 1,
          "Name": "Sarah Johnson",
          "Location": "New York, USA",
          "Avatar": {
            "id": 3,
            "url": "/uploads/avatar_sarah.jpg"
          }
        },
        "Rating": 5,
        "Date": "2024-01-15",
        "Title": "Pengalaman Bali yang Menakjubkan!",
        "Content": "Tur ini melampaui semua harapan saya...",
        "Helpful": 12,
        "Verified": true
      }
    ],
    "RelatedPackages": [
      {
        "id": 2,
        "Title": "Petualangan Gunung Bromo",
        "Slug": "petualangan-gunung-bromo"
      }
    ],
    "IsPopular": true,
    "IsFeatured": true,
    "Status": "Published",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z",
    "publishedAt": "2024-01-01T00:00:00.000Z"
  },
  "meta": {}
}
```

---

## Field Mapping untuk Chatbot

### Informasi Utama untuk Chatbot Response

```typescript
interface ChatbotPackageInfo {
  // Identitas Paket
  title: string;              // TourPackage.Title
  subtitle: string;          // TourPackage.Subtitle
  location: string;          // TourPackage.Location
  slug: string;              // TourPackage.Slug (untuk URL)
  
  // Harga & Rating
  price: number;            // TourPackage.Price
  originalPrice?: number;   // TourPackage.OriginalPrice
  discount?: number;        // TourPackage.Discount
  rating: number;          // TourPackage.Rating
  totalReviews: number;     // TourPackage.TotalReviews
  
  // Detail Paket
  duration: string;         // TourPackage.Duration
  groupSize: string;        // TourPackage.GroupSize
  minGroupSize: number;     // TourPackage.MinGroupSize
  maxGroupSize: number;     // TourPackage.MaxGroupSize
  
  // Highlights (untuk quick summary)
  highlights: string[];     // HeroSection.Highlights[].Text
  
  // Deskripsi
  description: string;       // TourPackage.Description (HTML, perlu di-parse)
  
  // Status
  isPopular: boolean;       // TourPackage.IsPopular
  isFeatured: boolean;     // TourPackage.IsFeatured
  status: string;          // TourPackage.Status
}
```

### Contoh Mapping Function untuk Chatbot

```typescript
function mapPackageForChatbot(package: TourPackage): ChatbotPackageInfo {
  return {
    title: package.Title,
    subtitle: package.Subtitle || '',
    location: package.Location,
    slug: package.Slug,
    price: package.Price,
    originalPrice: package.OriginalPrice,
    discount: package.Discount,
    rating: package.Rating,
    totalReviews: package.TotalReviews,
    duration: package.Duration,
    groupSize: package.GroupSize,
    minGroupSize: package.MinGroupSize,
    maxGroupSize: package.MaxGroupSize,
    highlights: package.HeroSection?.Highlights?.map(h => h.Text) || [],
    description: stripHtml(package.Description), // Remove HTML tags
    isPopular: package.IsPopular,
    isFeatured: package.IsFeatured,
    status: package.Status
  };
}
```

---

## Data yang Relevan untuk Chatbot

### 1. Quick Summary (Ringkasan Cepat)
- **Title** - Nama paket
- **Subtitle** - Durasi singkat
- **Location** - Lokasi destinasi
- **Price** - Harga
- **Rating** - Rating
- **Highlights** - Poin-poin utama (dari HeroSection.Highlights)

### 2. Detail Lengkap
- **Description** - Deskripsi lengkap (perlu parse HTML)
- **Duration** - Durasi paket
- **GroupSize** - Ukuran grup
- **Itinerary** - Rencana perjalanan harian
- **Inclusion** - Yang termasuk
- **Exclusions** - Yang tidak termasuk
- **ImportantNotes** - Catatan penting

### 3. Social Proof
- **Reviews** - Review dari pengguna
- **TotalReviews** - Jumlah total review
- **Rating** - Rating rata-rata

### 4. Rekomendasi
- **RelatedPackages** - Paket terkait
- **IsPopular** - Apakah populer
- **IsFeatured** - Apakah featured

---

## Contoh Query untuk Chatbot

### Get Package by Search Term (Location/Title)
```typescript
// Search by location
GET /api/tour-packages?filters[Location][$contains]=Bali&populate=*

// Search by title
GET /api/tour-packages?filters[Title][$contains]=Petualangan&populate=*
```

### Get Packages by Price Range
```typescript
// Price less than or equal
GET /api/tour-packages?filters[Price][$lte]=5000000&populate=*

// Price between
GET /api/tour-packages?filters[Price][$gte]=2000000&filters[Price][$lte]=5000000&populate=*
```

### Get Packages by Rating
```typescript
// Rating greater than or equal
GET /api/tour-packages?filters[Rating][$gte]=4.5&populate=*
```

### Get Packages by Duration
```typescript
// Search in duration string
GET /api/tour-packages?filters[Duration][$contains]=3 Hari&populate=*
```

---

## Helper Functions untuk Frontend

### Format Price
```typescript
function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
}
// Example: formatPrice(6188000) => "Rp 6.188.000"
```

### Format Rating
```typescript
function formatRating(rating: number, totalReviews: number): string {
  return `${rating.toFixed(1)} (${totalReviews} review${totalReviews > 1 ? 's' : ''})`;
}
// Example: formatRating(4.8, 124) => "4.8 (124 reviews)"
```

### Strip HTML from Description
```typescript
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}
```

### Format Time
```typescript
function formatTime(time: string): string {
  // Input: "08:00:00"
  // Output: "08:00"
  return time.substring(0, 5);
}
```

### Get Image URL
```typescript
function getImageUrl(media: MediaFile, size: 'thumbnail' | 'small' | 'medium' | 'large' = 'medium'): string {
  if (media.formats?.[size]) {
    return media.formats[size].url;
  }
  return media.url;
}
```

---

## Contoh Chatbot Response Format

### Quick Summary Response
```json
{
  "type": "package_summary",
  "data": {
    "title": "Paket Petualangan Bali",
    "subtitle": "3 Hari 2 Malam",
    "location": "Bali, Indonesia",
    "price": "Rp 6.188.000",
    "originalPrice": "Rp 7.500.000",
    "discount": "17%",
    "rating": "4.8",
    "totalReviews": 124,
    "highlights": [
      "Kunjungi Pura Tanah Lot",
      "Jelajahi Teras Sawah Ubud",
      "Matahari Terbenam di Pantai Jimbaran"
    ],
    "slug": "paket-petualangan-bali"
  }
}
```

### Detailed Response
```json
{
  "type": "package_detail",
  "data": {
    "title": "Paket Petualangan Bali",
    "description": "Rasakan keajaiban Bali dengan paket petualangan 3 hari...",
    "duration": "3 Hari 2 Malam",
    "groupSize": "2-8 Orang",
    "itinerary": [
      {
        "day": 1,
        "title": "Kedatangan & Eksplorasi Ubud",
        "activities": [
          {
            "time": "08:00",
            "title": "Penjemputan Hotel",
            "description": "Penjemputan dari hotel Anda"
          }
        ]
      }
    ],
    "inclusions": {
      "categories": [
        {
          "icon": "Car",
          "title": "Transportasi",
          "items": ["Kendaraan ber-AC", "Sopir profesional"]
        }
      ],
      "exclusions": ["Tiket pesawat internasional"],
      "notes": ["Harap bawa sepatu jalan yang nyaman"]
    },
    "reviews": [
      {
        "user": "Sarah Johnson",
        "rating": 5,
        "title": "Pengalaman Bali yang Menakjubkan!",
        "content": "Tur ini melampaui semua harapan saya..."
      }
    ]
  }
}
```

---

## Tips untuk Chatbot Integration

1. **Gunakan Slug untuk URL**: Slug unik dan SEO-friendly untuk link ke detail page
2. **Parse HTML Description**: Gunakan library seperti `html-to-text` untuk convert HTML ke plain text
3. **Handle Missing Data**: Selalu check untuk optional fields sebelum digunakan
4. **Format Numbers**: Format price dan rating dengan locale Indonesia
5. **Sort Gallery**: Sort Gallery items berdasarkan `Order` field
6. **Sort Itinerary**: Sort Itinerary days berdasarkan `Day` field
7. **Sort Activities**: Sort Activities berdasarkan `Time` field
8. **Filter Published**: Hanya tampilkan packages dengan `Status: "Published"`
9. **Use Related Packages**: Gunakan RelatedPackages untuk rekomendasi
10. **Cache Popular/Featured**: Cache popular dan featured packages untuk performa

---

## Error Handling

### Handle Empty Results
```typescript
if (!data || data.length === 0) {
  return {
    message: "Tidak ada paket tour yang ditemukan",
    data: []
  };
}
```

### Handle Missing Components
```typescript
const highlights = package.HeroSection?.Highlights || [];
const gallery = package.Gallery || [];
const itinerary = package.Itinerary || [];
```

---

## Performance Tips

1. **Selective Populate**: Hanya populate field yang diperlukan
   ```
   GET /api/tour-packages?populate[HeroSection][populate]=Highlights
   ```

2. **Pagination**: Gunakan pagination untuk list packages
   ```
   GET /api/tour-packages?pagination[page]=1&pagination[pageSize]=10
   ```

3. **Sorting**: Sort berdasarkan relevansi
   ```
   GET /api/tour-packages?sort=Rating:desc
   ```

4. **Filter Early**: Filter di query level, bukan di frontend
   ```
   GET /api/tour-packages?filters[Status][$eq]=Published&filters[IsPopular][$eq]=true
   ```

---

## Testing

### Test API Endpoints
```bash
# Get all packages
curl http://localhost:1337/api/tour-packages?populate=*

# Get by slug
curl "http://localhost:1337/api/tour-packages?filters[slug][$eq]=paket-petualangan-bali&populate=*"

# Get popular packages
curl "http://localhost:1337/api/tour-packages?filters[IsPopular][$eq]=true&populate=*"
```

---

## Changelog

- **v1.0.0** (2024-01-01): Initial documentation
  - Complete Tour Package structure
  - All component types documented
  - Chatbot integration guide
  - Example responses and queries

