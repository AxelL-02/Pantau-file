const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FOLDER = path.join(__dirname, 'catatan'); 
const BASE = path.join(__dirname, 'baseline.json'); 
const LOG = path.join(__dirname, 'history.log');

// Memindai folder untuk mencatat/mengambil waktu serta hash setiap file.
function scan() {
  const result = {};
  for (const file of fs.readdirSync(FOLDER)) {
    const filePath = path.join(FOLDER, file);
    result[file] = {
      waktu: Math.floor(fs.statSync(filePath).mtimeMs / 1000),
      hash: crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex'),
    };
  }
  return result;
}

// Menulis pesan perubahan beserta waktu ke log.
function catat(teks) {
  const baris = `${new Date().toISOString()} | ${teks}`;
  fs.appendFileSync(LOG, baris + '\n');
  console.log(baris);
}

// Mengubah waktu dalam milidetik menjadi format ISO.
const wkt = (ms) => new Date(ms).toISOString();

if (process.argv[2] === 'init') { // penetapan baseline

  fs.writeFileSync(BASE, JSON.stringify(scan(), null, 2));
  console.log('Baseline disimpan.');

} else if (process.argv[2] === 'check') { // pemeriksaan perubahan
  const awal = JSON.parse(fs.readFileSync(BASE, 'utf8'));
  const akhir = scan();

  let isChange = false;

  // Periksa file yang ada di akhir
  for (const file in akhir) {
    if (!awal[file]) { 
      catat(`${file} | DITAMBAH | waktu file ${wkt(akhir[file].waktu * 1000)}`); isChange = true; // file baru
    } else if (awal[file].hash !== akhir[file].hash) { 
      catat(`${file} | DIUBAH | waktu file ${wkt(akhir[file].waktu * 1000)}`); isChange = true; // file diubah
    }
  }

  // Periksa file yang ada di awal
  for (const file in awal) {
    if (!akhir[file]) { 
      catat(`${file} | DIHAPUS | waktu file ${wkt(awal[file].waktu * 1000)}`); isChange = true; // file dihapus
    }
  }
  if (!isChange) catat('AMAN'); // tidak ada perubahan
} else {
  console.log('Pemakaian: node cek.js init | node cek.js check');
}