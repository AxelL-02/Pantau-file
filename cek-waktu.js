const fs = require('fs');
const path = require('path');

const FOLDER = path.join(__dirname, 'catatan');
const awal = JSON.parse(fs.readFileSync(path.join(__dirname, 'baseline.json'), 'utf8')); // baca baseline

let isChange = false;

// Periksa file yang ada di folder
for (const file of fs.readdirSync(FOLDER)) {
  const filePath = path.join(FOLDER, file);
  const waktu = Math.floor(fs.statSync(filePath).mtimeMs / 1000); // baca waktu file

  if (awal[file] && awal[file].waktu !== waktu) { 
    console.log(`${file} | DIUBAH (waktu berbeda)`); isChange = true; 
  }
}
if (!isChange) console.log('AMAN');