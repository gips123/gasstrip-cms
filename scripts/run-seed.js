/**
 * Helper untuk menjalankan seed script
 * Script ini akan membaca dan menjalankan seed-tour-packages.js
 */

const fs = require('fs');
const path = require('path');

// Baca script seed
const seedScript = fs.readFileSync(
  path.join(__dirname, 'seed-tour-packages.js'),
  'utf8'
);

console.log('📝 Script seed sudah siap!');
console.log('\nUntuk menjalankan:');
console.log('1. Buka terminal baru');
console.log('2. Jalankan: npm run console');
console.log('3. Copy-paste seluruh isi file scripts/seed-tour-packages.js ke console');
console.log('4. Tekan Enter\n');

// Tampilkan preview script
console.log('Preview script (baris pertama):');
console.log(seedScript.split('\n').slice(0, 5).join('\n'));
console.log('...\n');

