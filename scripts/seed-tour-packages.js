/**
 * Script untuk memasukkan data Tour Packages
 * 
 * Cara menggunakan:
 * 1. Pastikan Strapi server sudah berjalan: npm run develop
 * 2. Buka terminal lain dan jalankan: npm run console
 * 3. Copy-paste seluruh isi script ini ke console
 * 4. Tekan Enter
 */

(async () => {
  console.log('🌱 Starting seed for Tour Packages...');

  try {
    // Cek apakah sudah ada data
    const existingPackages = await strapi.entityService.findMany('api::tour-package.tour-package', {
      limit: 100
    });

    if (existingPackages.length > 0) {
      console.log(`⚠️  Found ${existingPackages.length} existing packages.`);
      console.log('💡 To re-seed, delete existing packages first.');
      return;
    }

    // Data Paket 1: Paket Petualangan Bali
    const package1 = await strapi.entityService.create('api::tour-package.tour-package', {
      data: {
        Title: 'Paket Petualangan Bali',
        Subtitle: '3 Hari 2 Malam',
        Slug: 'paket-petualangan-bali',
        Location: 'Bali, Indonesia',
        Description: '<p>Rasakan keajaiban Bali dengan paket petualangan 3 hari yang telah kami kurasi dengan hati-hati. Jelajahi keindahan alam, budaya, dan kuliner yang memukau di Pulau Dewata. Dari pura-pura suci hingga teras sawah yang hijau, dari pantai yang eksotis hingga seni dan kerajinan tradisional - semua akan membuat perjalanan Anda tak terlupakan.</p><p>Paket ini dirancang untuk memberikan pengalaman autentik Bali dengan keseimbangan sempurna antara petualangan, relaksasi, dan eksplorasi budaya. Nikmati akomodasi nyaman, transportasi pribadi, dan pemandu lokal yang berpengalaman.</p>',
        Price: 6188000,
        OriginalPrice: 7500000,
        Discount: 17,
        Rating: 4.8,
        TotalReviews: 124,
        Duration: '3 Hari 2 Malam',
        GroupSize: '2-8 Orang',
        MinGroupSize: 2,
        MaxGroupSize: 8,
        HeroSection: {
          Highlights: [
            { Text: 'Kunjungi Pura Tanah Lot' },
            { Text: 'Jelajahi Teras Sawah Ubud' },
            { Text: 'Matahari Terbenam di Pantai Jimbaran' },
            { Text: 'Kelas Memasak Tradisional Bali' }
          ]
        },
        Gallery: [
          {
            Order: 1,
            Title: 'Pantai Kuta',
            Description: 'Pemandangan pantai yang menakjubkan di Kuta, Bali',
            AltText: 'Bali Beach View'
          },
          {
            Order: 2,
            Title: 'Teras Sawah Ubud',
            Description: 'Pemandangan teras sawah yang hijau dan menenangkan di Ubud',
            AltText: 'Ubud Rice Terrace'
          },
          {
            Order: 3,
            Title: 'Pura Tanah Lot',
            Description: 'Pura laut ikonik dengan pemandangan sunset yang spektakuler',
            AltText: 'Tanah Lot Temple'
          },
          {
            Order: 4,
            Title: 'Pantai Jimbaran',
            Description: 'Sunset yang indah di Pantai Jimbaran',
            AltText: 'Jimbaran Beach Sunset'
          }
        ],
        Itinerary: [
          {
            Day: 1,
            Title: 'Kedatangan & Eksplorasi Ubud',
            Date: 'Hari 1',
            Activities: [
              {
                Time: '08:00:00',
                Title: 'Penjemputan Hotel',
                Description: 'Penjemputan dari hotel Anda di area Denpasar atau Sanur',
                Location: 'Denpasar/Sanur',
                Duration: '30 menit'
              },
              {
                Time: '09:00:00',
                Title: 'Kunjungi Pura Tanah Lot',
                Description: 'Jelajahi pura laut ikonik dan saksikan pemandangan laut yang menakjubkan',
                Location: 'Tanah Lot, Tabanan',
                Duration: '2 jam'
              },
              {
                Time: '12:00:00',
                Title: 'Makan Siang Tradisional',
                Description: 'Nikmati hidangan tradisional Bali di restoran lokal',
                Location: 'Ubud',
                Duration: '1 jam'
              },
              {
                Time: '14:00:00',
                Title: 'Eksplorasi Teras Sawah Tegalalang',
                Description: 'Berjalan-jalan di antara teras sawah yang hijau dan menakjubkan',
                Location: 'Tegalalang, Ubud',
                Duration: '2 jam'
              },
              {
                Time: '17:00:00',
                Title: 'Check-in Hotel',
                Description: 'Check-in ke hotel dan istirahat',
                Location: 'Ubud',
                Duration: '-'
              }
            ]
          },
          {
            Day: 2,
            Title: 'Petualangan Budaya & Alam',
            Date: 'Hari 2',
            Activities: [
              {
                Time: '08:00:00',
                Title: 'Sarapan di Hotel',
                Description: 'Sarapan pagi dengan pemandangan sawah',
                Location: 'Hotel Ubud',
                Duration: '1 jam'
              },
              {
                Time: '09:30:00',
                Title: 'Kunjungi Monkey Forest',
                Description: 'Interaksi dengan monyet dan eksplorasi hutan suci',
                Location: 'Ubud Monkey Forest',
                Duration: '1.5 jam'
              },
              {
                Time: '11:30:00',
                Title: 'Kelas Memasak Tradisional',
                Description: 'Pelajari cara memasak hidangan tradisional Bali',
                Location: 'Ubud Cooking Class',
                Duration: '3 jam'
              },
              {
                Time: '15:00:00',
                Title: 'Kunjungi Pura Tirta Empul',
                Description: 'Kunjungi pura air suci dan pelajari ritual pembersihan',
                Location: 'Tampaksiring',
                Duration: '1.5 jam'
              },
              {
                Time: '17:30:00',
                Title: 'Sunset di Pantai Jimbaran',
                Description: 'Nikmati sunset sambil menikmati seafood bakar',
                Location: 'Pantai Jimbaran',
                Duration: '2 jam'
              }
            ]
          },
          {
            Day: 3,
            Title: 'Relaksasi & Keberangkatan',
            Date: 'Hari 3',
            Activities: [
              {
                Time: '08:00:00',
                Title: 'Sarapan & Check-out',
                Description: 'Sarapan terakhir dan check-out dari hotel',
                Location: 'Hotel Ubud',
                Duration: '1 jam'
              },
              {
                Time: '09:30:00',
                Title: 'Belanja Souvenir',
                Description: 'Kunjungi pasar seni dan beli oleh-oleh khas Bali',
                Location: 'Pasar Seni Ubud',
                Duration: '1.5 jam'
              },
              {
                Time: '11:30:00',
                Title: 'Transfer ke Bandara',
                Description: 'Transfer kembali ke bandara atau hotel',
                Location: 'Bandara Ngurah Rai',
                Duration: '1 jam'
              }
            ]
          }
        ],
        Inclusion: {
          InclusionCategories: [
            {
              Icon: 'Car',
              Title: 'Transportasi',
              Items: [
                { Text: 'Kendaraan ber-AC' },
                { Text: 'Sopir profesional' },
                { Text: 'Bahan bakar dan tol' },
                { Text: 'Transfer bandara' }
              ]
            },
            {
              Icon: 'Utensils',
              Title: 'Makanan',
              Items: [
                { Text: 'Sarapan harian' },
                { Text: 'Makan siang tradisional Bali' },
                { Text: 'Makan malam seafood di Jimbaran' }
              ]
            },
            {
              Icon: 'MapPin',
              Title: 'Aktivitas & Tiket',
              Items: [
                { Text: 'Tiket masuk semua destinasi' },
                { Text: 'Kelas memasak tradisional' },
                { Text: 'Pemandu lokal berpengalaman' }
              ]
            },
            {
              Icon: 'Shield',
              Title: 'Keamanan & Dukungan',
              Items: [
                { Text: 'Asuransi perjalanan' },
                { Text: 'Dukungan 24/7' },
                { Text: 'Panduan keamanan' }
              ]
            }
          ],
          Exclusions: [
            { Text: 'Tiket pesawat internasional' },
            { Text: 'Pengeluaran pribadi' },
            { Text: 'Aktivitas opsional' },
            { Text: 'Tips untuk pemandu dan sopir' }
          ],
          ImportantNotes: [
            { Text: 'Harap bawa sepatu jalan yang nyaman dan pakaian ringan' },
            { Text: 'Kamera dan barang pribadi menjadi tanggung jawab Anda' },
            { Text: 'Dianjurkan membawa tabir surya dan topi' },
            { Text: 'Hormati budaya dan tradisi lokal selama perjalanan' }
          ]
        },
        Reviews: [
          {
            User: {
              Name: 'Sarah Johnson',
              Location: 'New York, USA'
            },
            Rating: 5,
            Date: '2024-01-15',
            Title: 'Pengalaman Bali yang Menakjubkan!',
            Content: 'Tur ini melampaui semua harapan saya. Pemandu sangat informatif dan ramah, destinasi yang dikunjungi sangat indah, dan makanan yang disajikan luar biasa. Terutama suka dengan kelas memasak dan sunset di Jimbaran. Sangat direkomendasikan!',
            Helpful: 12,
            Verified: true
          },
          {
            User: {
              Name: 'Michael Chen',
              Location: 'Singapore'
            },
            Rating: 5,
            Date: '2024-02-20',
            Title: 'Perjalanan yang Sempurna',
            Content: 'Paket ini sangat lengkap dan terorganisir dengan baik. Dari awal sampai akhir semuanya berjalan lancar. Teras sawah Ubud adalah highlight perjalanan saya. Akomodasi juga sangat nyaman. Terima kasih untuk pengalaman yang luar biasa!',
            Helpful: 8,
            Verified: true
          },
          {
            User: {
              Name: 'Emma Williams',
              Location: 'London, UK'
            },
            Rating: 4,
            Date: '2024-03-10',
            Title: 'Great Experience dengan Minor Issues',
            Content: 'Secara keseluruhan perjalanan sangat menyenangkan. Destinasi yang dikunjungi sangat menarik dan pemandu sangat membantu. Hanya sedikit masalah dengan jadwal yang sedikit ketat, tapi tidak mengurangi kesenangan perjalanan.',
            Helpful: 5,
            Verified: true
          }
        ],
        IsPopular: true,
        IsFeatured: true,
        Status: 'Published'
      }
    });

    console.log(`✅ Created: ${package1.Title} (${package1.Slug})`);

    // Data Paket 2: Petualangan Gunung Bromo
    const package2 = await strapi.entityService.create('api::tour-package.tour-package', {
      data: {
        Title: 'Petualangan Gunung Bromo',
        Subtitle: '2 Hari 1 Malam',
        Slug: 'petualangan-gunung-bromo',
        Location: 'Bromo Tengger Semeru, Jawa Timur',
        Description: '<p>Nikmati pengalaman menakjubkan menyaksikan sunrise di Gunung Bromo, salah satu gunung berapi paling ikonik di Indonesia. Perjalanan ini akan membawa Anda ke ketinggian untuk menyaksikan keindahan alam yang luar biasa, dari lautan pasir hingga kawah yang masih aktif.</p><p>Paket ini dirancang khusus untuk para petualang yang ingin merasakan sensasi mendaki dan menyaksikan keindahan alam Jawa Timur. Dengan akomodasi yang nyaman dan transportasi yang terjamin, perjalanan Anda akan menjadi pengalaman yang tak terlupakan.</p>',
        Price: 2850000,
        OriginalPrice: 3500000,
        Discount: 18,
        Rating: 4.9,
        TotalReviews: 89,
        Duration: '2 Hari 1 Malam',
        GroupSize: '4-12 Orang',
        MinGroupSize: 4,
        MaxGroupSize: 12,
        HeroSection: {
          Highlights: [
            { Text: 'Sunrise di Gunung Bromo' },
            { Text: 'Jelajahi Lautan Pasir' },
            { Text: 'Mendaki ke Kawah Bromo' },
            { Text: 'Pemandangan Gunung Semeru' }
          ]
        },
        Gallery: [
          {
            Order: 1,
            Title: 'Sunrise di Bromo',
            Description: 'Momen spektakuler sunrise di Gunung Bromo',
            AltText: 'Bromo Sunrise'
          },
          {
            Order: 2,
            Title: 'Lautan Pasir',
            Description: 'Eksplorasi lautan pasir yang luas',
            AltText: 'Sea of Sand'
          },
          {
            Order: 3,
            Title: 'Kawah Bromo',
            Description: 'Pemandangan kawah aktif Gunung Bromo',
            AltText: 'Bromo Crater'
          },
          {
            Order: 4,
            Title: 'Gunung Semeru',
            Description: 'Pemandangan Gunung Semeru dari Penanjakan',
            AltText: 'Mount Semeru'
          }
        ],
        Itinerary: [
          {
            Day: 1,
            Title: 'Perjalanan ke Bromo',
            Date: 'Hari 1',
            Activities: [
              {
                Time: '12:00:00',
                Title: 'Penjemputan',
                Description: 'Penjemputan dari hotel atau bandara di Surabaya/Malang',
                Location: 'Surabaya/Malang',
                Duration: '1 jam'
              },
              {
                Time: '14:00:00',
                Title: 'Perjalanan ke Cemoro Lawang',
                Description: 'Perjalanan menuju basecamp dengan pemandangan yang indah',
                Location: 'Cemoro Lawang',
                Duration: '3-4 jam'
              },
              {
                Time: '18:00:00',
                Title: 'Check-in Hotel',
                Description: 'Check-in dan makan malam',
                Location: 'Cemoro Lawang',
                Duration: '-'
              },
              {
                Time: '22:00:00',
                Title: 'Briefing & Persiapan',
                Description: 'Briefing untuk pendakian esok hari',
                Location: 'Hotel',
                Duration: '30 menit'
              }
            ]
          },
          {
            Day: 2,
            Title: 'Sunrise & Eksplorasi Bromo',
            Date: 'Hari 2',
            Activities: [
              {
                Time: '03:00:00',
                Title: 'Berangkat ke Penanjakan',
                Description: 'Berangkat menuju Penanjakan untuk menyaksikan sunrise',
                Location: 'Penanjakan',
                Duration: '1 jam'
              },
              {
                Time: '05:30:00',
                Title: 'Sunrise di Penanjakan',
                Description: 'Menyaksikan sunrise spektakuler dengan pemandangan Gunung Bromo dan Semeru',
                Location: 'Penanjakan',
                Duration: '1.5 jam'
              },
              {
                Time: '07:30:00',
                Title: 'Jelajahi Lautan Pasir',
                Description: 'Menyusuri lautan pasir dengan jeep menuju Gunung Bromo',
                Location: 'Lautan Pasir',
                Duration: '1 jam'
              },
              {
                Time: '08:30:00',
                Title: 'Mendaki ke Kawah Bromo',
                Description: 'Mendaki 250 anak tangga menuju kawah Bromo',
                Location: 'Kawah Bromo',
                Duration: '1.5 jam'
              },
              {
                Time: '10:30:00',
                Title: 'Sarapan & Istirahat',
                Description: 'Sarapan dan istirahat sejenak',
                Location: 'Cemoro Lawang',
                Duration: '1 jam'
              },
              {
                Time: '12:00:00',
                Title: 'Perjalanan Kembali',
                Description: 'Perjalanan kembali ke Surabaya/Malang',
                Location: 'Surabaya/Malang',
                Duration: '3-4 jam'
              }
            ]
          }
        ],
        Inclusion: {
          InclusionCategories: [
            {
              Icon: 'Car',
              Title: 'Transportasi',
              Items: [
                { Text: 'Jeep 4x4 untuk lautan pasir' },
                { Text: 'Transportasi Surabaya/Malang - Bromo' },
                { Text: 'Sopir berpengalaman' }
              ]
            },
            {
              Icon: 'MapPin',
              Title: 'Aktivitas & Tiket',
              Items: [
                { Text: 'Tiket masuk Taman Nasional Bromo Tengger Semeru' },
                { Text: 'Tiket masuk Penanjakan' },
                { Text: 'Pemandu lokal' }
              ]
            },
            {
              Icon: 'Shield',
              Title: 'Keamanan',
              Items: [
                { Text: 'Masker untuk debu vulkanik' },
                { Text: 'Asuransi perjalanan' },
                { Text: 'Dukungan 24/7' }
              ]
            }
          ],
          Exclusions: [
            { Text: 'Tiket pesawat' },
            { Text: 'Makanan dan minuman pribadi' },
            { Text: 'Tips untuk pemandu dan sopir' }
          ],
          ImportantNotes: [
            { Text: 'Dianjurkan membawa jaket tebal karena suhu sangat dingin di pagi hari (bisa mencapai 5-10°C)' },
            { Text: 'Bawa masker untuk melindungi dari debu vulkanik' },
            { Text: 'Kondisi fisik yang baik diperlukan untuk mendaki' },
            { Text: 'Tidak disarankan untuk penderita asma atau masalah pernapasan' }
          ]
        },
        Reviews: [
          {
            User: {
              Name: 'David Lee',
              Location: 'Jakarta, Indonesia'
            },
            Rating: 5,
            Date: '2024-01-25',
            Title: 'Sunrise yang Spektakuler!',
            Content: 'Pengalaman yang luar biasa! Sunrise di Bromo benar-benar menakjubkan. Pemandu sangat membantu dan transportasi sangat nyaman. Sangat direkomendasikan untuk siapa saja yang ingin melihat keindahan alam Indonesia.',
            Helpful: 15,
            Verified: true
          },
          {
            User: {
              Name: 'Lisa Anderson',
              Location: 'Melbourne, Australia'
            },
            Rating: 5,
            Date: '2024-02-14',
            Title: 'Unforgettable Experience',
            Content: 'This was one of the most amazing experiences of my life. The sunrise was absolutely breathtaking and the guide was very knowledgeable. The jeep ride through the sea of sand was so much fun!',
            Helpful: 10,
            Verified: true
          }
        ],
        IsPopular: true,
        IsFeatured: false,
        Status: 'Published'
      }
    });

    console.log(`✅ Created: ${package2.Title} (${package2.Slug})`);

    // Data Paket 3: Eksplorasi Yogyakarta & Borobudur
    const package3 = await strapi.entityService.create('api::tour-package.tour-package', {
      data: {
        Title: 'Eksplorasi Yogyakarta & Borobudur',
        Subtitle: '4 Hari 3 Malam',
        Slug: 'eksplorasi-yogyakarta-borobudur',
        Location: 'Yogyakarta, Indonesia',
        Description: '<p>Jelajahi keindahan budaya dan sejarah Yogyakarta dengan paket lengkap 4 hari 3 malam. Dari Candi Borobudur yang megah hingga Keraton Yogyakarta yang bersejarah, dari Malioboro yang ramai hingga pantai-pantai eksotis - semua akan membuat perjalanan Anda penuh dengan pengalaman berharga.</p><p>Paket ini dirancang untuk memberikan pengalaman lengkap tentang budaya Jawa, sejarah, dan keindahan alam Yogyakarta. Dengan akomodasi yang nyaman, transportasi pribadi, dan pemandu lokal yang berpengalaman, perjalanan Anda akan menjadi kenangan yang tak terlupakan.</p>',
        Price: 4850000,
        OriginalPrice: 5800000,
        Discount: 16,
        Rating: 4.7,
        TotalReviews: 156,
        Duration: '4 Hari 3 Malam',
        GroupSize: '2-10 Orang',
        MinGroupSize: 2,
        MaxGroupSize: 10,
        HeroSection: {
          Highlights: [
            { Text: 'Kunjungi Candi Borobudur' },
            { Text: 'Eksplorasi Keraton Yogyakarta' },
            { Text: 'Sunrise di Prambanan' },
            { Text: 'Belanja di Malioboro' }
          ]
        },
        Gallery: [
          {
            Order: 1,
            Title: 'Candi Borobudur',
            Description: 'Candi Buddha terbesar di dunia',
            AltText: 'Borobudur Temple'
          },
          {
            Order: 2,
            Title: 'Keraton Yogyakarta',
            Description: 'Istana kerajaan yang masih aktif',
            AltText: 'Yogyakarta Palace'
          },
          {
            Order: 3,
            Title: 'Candi Prambanan',
            Description: 'Kompleks candi Hindu yang megah',
            AltText: 'Prambanan Temple'
          },
          {
            Order: 4,
            Title: 'Malioboro',
            Description: 'Jalan utama Yogyakarta yang terkenal',
            AltText: 'Malioboro Street'
          }
        ],
        Itinerary: [
          {
            Day: 1,
            Title: 'Kedatangan & Eksplorasi Kota',
            Date: 'Hari 1',
            Activities: [
              {
                Time: '10:00:00',
                Title: 'Penjemputan',
                Description: 'Penjemputan dari bandara atau stasiun',
                Location: 'Bandara/Stasiun Yogyakarta',
                Duration: '30 menit'
              },
              {
                Time: '11:00:00',
                Title: 'Check-in Hotel',
                Description: 'Check-in ke hotel dan istirahat',
                Location: 'Hotel Yogyakarta',
                Duration: '1 jam'
              },
              {
                Time: '13:00:00',
                Title: 'Makan Siang',
                Description: 'Makan siang di restoran lokal',
                Location: 'Yogyakarta',
                Duration: '1 jam'
              },
              {
                Time: '14:30:00',
                Title: 'Kunjungi Keraton Yogyakarta',
                Description: 'Eksplorasi istana kerajaan dan pelajari sejarahnya',
                Location: 'Keraton Yogyakarta',
                Duration: '2 jam'
              },
              {
                Time: '17:00:00',
                Title: 'Belanja di Malioboro',
                Description: 'Belanja oleh-oleh dan eksplorasi Malioboro',
                Location: 'Malioboro',
                Duration: '2 jam'
              }
            ]
          },
          {
            Day: 2,
            Title: 'Candi Borobudur & Prambanan',
            Date: 'Hari 2',
            Activities: [
              {
                Time: '05:00:00',
                Title: 'Sunrise di Candi Borobudur',
                Description: 'Menyaksikan sunrise spektakuler di Candi Borobudur',
                Location: 'Candi Borobudur',
                Duration: '2 jam'
              },
              {
                Time: '08:00:00',
                Title: 'Eksplorasi Candi Borobudur',
                Description: 'Jelajahi kompleks candi dan pelajari sejarahnya',
                Location: 'Candi Borobudur',
                Duration: '2 jam'
              },
              {
                Time: '10:30:00',
                Title: 'Sarapan',
                Description: 'Sarapan di area candi',
                Location: 'Borobudur',
                Duration: '1 jam'
              },
              {
                Time: '12:00:00',
                Title: 'Kunjungi Candi Prambanan',
                Description: 'Eksplorasi kompleks candi Hindu yang megah',
                Location: 'Candi Prambanan',
                Duration: '2.5 jam'
              },
              {
                Time: '15:00:00',
                Title: 'Kembali ke Hotel',
                Description: 'Kembali ke hotel dan istirahat',
                Location: 'Hotel Yogyakarta',
                Duration: '1 jam'
              }
            ]
          },
          {
            Day: 3,
            Title: 'Gunung Merapi & Kaliurang',
            Date: 'Hari 3',
            Activities: [
              {
                Time: '08:00:00',
                Title: 'Sarapan',
                Description: 'Sarapan di hotel',
                Location: 'Hotel',
                Duration: '1 jam'
              },
              {
                Time: '09:30:00',
                Title: 'Jeep Tour Gunung Merapi',
                Description: 'Petualangan dengan jeep menyusuri lereng Gunung Merapi',
                Location: 'Gunung Merapi',
                Duration: '3 jam'
              },
              {
                Time: '13:00:00',
                Title: 'Makan Siang di Kaliurang',
                Description: 'Makan siang dengan pemandangan gunung',
                Location: 'Kaliurang',
                Duration: '1 jam'
              },
              {
                Time: '14:30:00',
                Title: 'Eksplorasi Kaliurang',
                Description: 'Jelajahi area Kaliurang dan nikmati udara sejuk',
                Location: 'Kaliurang',
                Duration: '2 jam'
              },
              {
                Time: '17:00:00',
                Title: 'Kembali ke Hotel',
                Description: 'Kembali ke hotel',
                Location: 'Hotel Yogyakarta',
                Duration: '1 jam'
              }
            ]
          },
          {
            Day: 4,
            Title: 'Keberangkatan',
            Date: 'Hari 4',
            Activities: [
              {
                Time: '08:00:00',
                Title: 'Sarapan & Check-out',
                Description: 'Sarapan terakhir dan check-out',
                Location: 'Hotel',
                Duration: '1 jam'
              },
              {
                Time: '10:00:00',
                Title: 'Transfer ke Bandara/Stasiun',
                Description: 'Transfer ke bandara atau stasiun',
                Location: 'Bandara/Stasiun',
                Duration: '1 jam'
              }
            ]
          }
        ],
        Inclusion: {
          InclusionCategories: [
            {
              Icon: 'Car',
              Title: 'Transportasi',
              Items: [
                { Text: 'Kendaraan ber-AC' },
                { Text: 'Jeep untuk tour Merapi' },
                { Text: 'Sopir profesional' },
                { Text: 'Transfer bandara/stasiun' }
              ]
            },
            {
              Icon: 'Utensils',
              Title: 'Makanan',
              Items: [
                { Text: 'Sarapan harian' },
                { Text: 'Makan siang di hari 1, 2, dan 3' }
              ]
            },
            {
              Icon: 'MapPin',
              Title: 'Aktivitas & Tiket',
              Items: [
                { Text: 'Tiket masuk semua destinasi' },
                { Text: 'Sunrise ticket Borobudur' },
                { Text: 'Jeep tour Merapi' },
                { Text: 'Pemandu lokal' }
              ]
            },
            {
              Icon: 'Shield',
              Title: 'Keamanan',
              Items: [
                { Text: 'Asuransi perjalanan' },
                { Text: 'Dukungan 24/7' }
              ]
            }
          ],
          Exclusions: [
            { Text: 'Tiket pesawat/kereta' },
            { Text: 'Makan malam' },
            { Text: 'Pengeluaran pribadi' },
            { Text: 'Tips' }
          ],
          ImportantNotes: [
            { Text: 'Bawa pakaian yang nyaman untuk berjalan' },
            { Text: 'Dianjurkan membawa kamera untuk dokumentasi' },
            { Text: 'Hormati aturan dan budaya lokal' },
            { Text: 'Untuk sunrise di Borobudur, berangkat sangat pagi' }
          ]
        },
        Reviews: [
          {
            User: {
              Name: 'Robert Kim',
              Location: 'Seoul, South Korea'
            },
            Rating: 5,
            Date: '2024-02-05',
            Title: 'Amazing Cultural Experience',
            Content: 'This package gave us a comprehensive experience of Yogyakarta culture and history. The Borobudur sunrise was absolutely magical, and the guide was very knowledgeable. Highly recommended!',
            Helpful: 18,
            Verified: true
          },
          {
            User: {
              Name: 'Maria Garcia',
              Location: 'Barcelona, Spain'
            },
            Rating: 4,
            Date: '2024-03-18',
            Title: 'Great Tour dengan Beberapa Catatan',
            Content: 'Tour yang sangat informatif dan terorganisir dengan baik. Semua destinasi sangat menarik. Hanya sedikit masalah dengan jadwal yang agak padat, tapi secara keseluruhan sangat menyenangkan.',
            Helpful: 7,
            Verified: true
          }
        ],
        IsPopular: false,
        IsFeatured: true,
        Status: 'Published'
      }
    });

    console.log(`✅ Created: ${package3.Title} (${package3.Slug})`);

    // Set up relations between packages
    // Use documentId for Strapi v5
    try {
      await strapi.entityService.update('api::tour-package.tour-package', package1.documentId, {
        data: {
          RelatedPackages: [package2.documentId, package3.documentId]
        }
      });

      await strapi.entityService.update('api::tour-package.tour-package', package2.documentId, {
        data: {
          RelatedPackages: [package1.documentId]
        }
      });

      await strapi.entityService.update('api::tour-package.tour-package', package3.documentId, {
        data: {
          RelatedPackages: [package1.documentId]
        }
      });

      console.log('✅ Set up relations between packages');
    } catch (relationError) {
      console.log('⚠️  Warning: Could not set up relations. You can set them manually in Admin Panel.');
      console.log('   Relations are optional and can be configured later.');
    }
    console.log(`\n🎉 Successfully seeded 3 tour packages!`);
    console.log('\n📝 Note: You need to upload images manually through Strapi Admin Panel for:');
    console.log('   - HeroSection.HeroImages');
    console.log('   - Gallery[].Image');
    console.log('   - Reviews[].User.Avatar');

  } catch (error) {
    console.error('❌ Error seeding tour packages:', error);
    throw error;
  }
})();

