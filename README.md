# Program Sederhana Final Project Keamanan Sistem Informasi

Topik 8: Pemeriksaan Perubahan File

Program ini memeriksa perubahan file di folder `catatan/` dengan dua metode, yaitu perbandingan waktu modifikasi dan perbandingan hash SHA-256 dari isi file.

## Anggota Kelompok

| Nama | NPM |
| --- | --- |
| Axel Arwanov Firdaus Mahaputra | 24082010169 |
| Gratia Novelin Tamba | 24082010178 |

## Struktur Folder

| File atau folder | Fungsi |
| --- | --- |
| `catatan/` | Menyimpan file yang diperiksa. |
| `backup/` | Folder cadangan untuk reset / pemulihan |
| `cek.js` | Mencatat kondisi awal dan memeriksa perubahan berdasarkan hash. |
| `cek-waktu.js` | Memeriksa perubahan waktu modifikasi. |
| `ubah-isi.js` | Menjalankan simulasi perubahan isi file. |
| `baseline.json` | Dibuat saat inisialisasi untuk menyimpan kondisi awal. |
| `history.log` | Dibuat saat pemeriksaan pertama dengan `node cek.js check`. |

## Cara Menjalankan Program

Pastikan Node.js sudah terpasang. Buka terminal di folder utama repositori.

1. Simpan kondisi awal file.

   ```bash
   node cek.js init
   ```

2. Ubah salah satu file di folder `catatan/`, lalu jalankan kedua pemeriksaan.

   ```bash
   node cek-waktu.js
   node cek.js check
   ```

**Simulasi opsional**

Sebelum mengubah file secara manual, kamu bisa menjalankan perintah berikut setelah inisialisasi. Pastikan `catatan/diary.txt` tersedia dan sudah dicadangkan karena simulasi akan **menimpa isinya**.

```bash
node ubah-isi.js
node cek-waktu.js
node cek.js check
```

Simulasi mengembalikan waktu modifikasi ke semula. Jika isi file berbeda dari kondisi awal, pemeriksaan hash akan menampilkan `DIUBAH`, sementara pemeriksaan waktu akan menampilkan `AMAN`.

## Cara Kerja

1. Saat inisialisasi, program menyimpan nama, waktu modifikasi, dan hash SHA-256 setiap file ke `baseline.json`.
2. `cek-waktu.js` membandingkan waktu modifikasi file dengan catatan awal.
3. `cek.js check` membandingkan daftar nama dan hash file dengan kondisi awal. Program menampilkan hasil di terminal dan mencatatnya di `history.log` dengan status `DITAMBAH`, `DIUBAH`, `DIHAPUS`, atau `AMAN`.

## Keterbatasan

- Pemeriksaan berjalan hanya saat perintah dijalankan.
- Program hanya mendukung file langsung di dalam `catatan/`. Subfolder dapat menyebabkan kesalahan.
- Pemeriksaan waktu tidak mendeteksi penambahan, penghapusan, atau perubahan isi jika waktu modifikasi tetap sama hingga hitungan detik.
- Menjalankan ulang `node cek.js init` akan menimpa kondisi awal yang tersimpan.
