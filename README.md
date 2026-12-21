# Program Sederhana Final Project Keamanan Sistem Informasi

Topik 8: Pemeriksaan Perubahan File  
Lingkungan pengujian: Lokal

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

## Cara Kerja

1. Saat inisialisasi, program menyimpan nama, waktu modifikasi, dan hash SHA-256 setiap file ke `baseline.json`.
2. `cek-waktu.js` membandingkan waktu modifikasi file dengan catatan awal.
3. `cek.js check` membandingkan daftar nama dan hash file dengan kondisi awal. Program menampilkan hasil di terminal dan mencatatnya di `history.log` dengan status `DITAMBAH`, `DIUBAH`, `DIHAPUS`, atau `AMAN`.

## Cara Menjalankan Program

Simulasi pengujian dilakukan pada **OS Windows**. Pastikan Node.js sudah terpasang. Buka **Command Prompt (CMD)** dan **PowerShell** di folder utama repositori.

- **CMD** digunakan untuk menjalankan program dengan perintah `node`.
- **PowerShell** digunakan untuk melakukan pemulihan manual (kontrol) atau reset.

### Persiapan

Pastikan `catatan/diary.txt` tersedia dan isinya berbeda dari `hari ini biasa saja`.

Jalankan ketiga pengujian secara berurutan. **Jalankan `init` hanya sekali** agar semua hasil dibandingkan dengan kondisi awal yang sama.

### Uji 1: Normal

Di **CMD**, simpan kondisi awal lalu langsung periksa tanpa mengubah isi folder.

```cmd
node cek.js init
node cek.js check
```

**Hasil yang diharapkan** adalah `AMAN` karena tidak ada perubahan sejak kondisi awal disimpan.

### Uji 2: Bermasalah

Di **CMD**, jalankan simulasi yang mengubah isi `diary.txt` dan mengembalikan waktu modifikasinya. Periksa hanya berdasarkan waktu.

```cmd
node ubah-isi.js
node cek-waktu.js
```

**Hasil yang diharapkan** adalah `AMAN` meskipun isi file sudah berubah. Pemeriksaan waktu saja melewatkan perubahan tersebut. Biarkan file dalam kondisi ini untuk Uji 3.

### Uji 3: Setelah Kontrol

Di **CMD**, periksa file yang sama dengan hash SHA-256.

```cmd
node cek.js check
```

**Hasil yang diharapkan** adalah `diary.txt | DIUBAH` karena hash isi file berbeda dari hash awal.

Selanjutnya, di **CMD**, tambahkan satu file baru dan hapus file yang sudah tercatat saat inisialisasi. Jalankan pemeriksaan kembali.

```cmd
echo File baru>catatan\diary-baru.txt
del catatan\lost-diary.txt
node cek.js check
```

| File | Status yang diharapkan |
| --- | --- |
| `diary.txt` | `DIUBAH` |
| `diary-baru.txt` | `DITAMBAH` |
| `lost-diary.txt` | `DIHAPUS` |

#### Pemulihan manual (kontrol)

Kembali ke **PowerShell** yang digunakan saat persiapan. Pulihkan `diary.txt` dan salinannya dari cadangan, lalu hapus file baru yang dibuat saat pengujian.

```powershell
Copy-Item backup/diary.txt catatan/diary.txt
Copy-Item backup/lost-diary.txt catatan/lost-diary.txt
Remove-Item .\catatan\diary-baru.txt
```

Kembali ke **CMD** dan periksa ulang tanpa menjalankan `init`.

```cmd
node cek.js check
```

**Hasil akhir yang diharapkan** adalah `AMAN` karena daftar file dan hash isinya kembali sesuai dengan kondisi awal.

## Keterbatasan

- Pemeriksaan berjalan hanya saat perintah dijalankan.
- Program hanya mendukung file langsung di dalam `catatan/`. Subfolder dapat menyebabkan kesalahan.
- Pemeriksaan waktu tidak mendeteksi penambahan, penghapusan, atau perubahan isi jika waktu modifikasi tetap sama hingga hitungan detik.
- Menjalankan ulang `node cek.js init` akan menimpa kondisi awal yang tersimpan.
