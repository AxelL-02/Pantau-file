const fs = require('fs');
const filePath = 'catatan/diary.txt';
const { atime, mtime } = fs.statSync(filePath); // simpan waktu asli
fs.writeFileSync(filePath, 'hari ini biasa saja'); // ubah isi
fs.utimesSync(filePath, atime, mtime); // kembalikan waktu