# Panduan Import Data Pendidikan via CSV

## Cara Menggunakan

### 1. Persiapkan File CSV

Buat file CSV dengan nama `pendidikan.csv` di folder `database/seeders/data/`

Format CSV harus seperti ini:
```csv
No,Nama,Alamat,Kelurahan,Kecamatan,Jenis,Latitude,Longitude
1,MI Negeri 1 Balikpapan,Jl. Mulawarman RT.06 No. 10,Manggar Baru,Balikpapan Timur,MI Negeri,-1.216973,116.972547
2,SMAN 1 Balikpapan,Jl. Kapten Piere Tendean RT.30,Telaga Sari,Balikpapan Kota,SMA Negeri,-1.270919,116.832666
```

### 2. Kolom yang Diperlukan

| Kolom | Deskripsi | Contoh |
|-------|-----------|--------|
| No | Nomor urut | 1, 2, 3, ... |
| Nama | Nama sekolah/lembaga | MI Negeri 1 Balikpapan |
| Alamat | Alamat lengkap | Jl. Mulawarman RT.06 No. 10 |
| Kelurahan | Nama kelurahan | Manggar Baru |
| Kecamatan | Nama kecamatan | Balikpapan Timur |
| Jenis | Jenis pendidikan | MI Negeri, SMA Swasta, SD Negeri, dll |
| Latitude | Koordinat latitude | -1.216973 |
| Longitude | Koordinat longitude | 116.972547 |

### 3. Jalankan Import

```bash
php artisan db:seed --class=EducationCsvSeeder
```

### 4. Tips

- **Gunakan Excel/Google Sheets** untuk edit data, lalu export ke CSV
- **Encoding**: Pastikan file CSV menggunakan UTF-8
- **Separator**: Gunakan koma (,) sebagai pemisah
- **Koordinat**: Gunakan titik (.) bukan koma untuk desimal
- **Backup**: Backup database sebelum import data besar

### 5. Contoh Data dari User

Anda bisa copy-paste data yang diberikan user ke Excel dengan format:
- Kolom A: No
- Kolom B: Nama
- Kolom C: Alamat
- Kolom D: Kelurahan
- Kolom E: Kecamatan
- Kolom F: Jenis
- Kolom G: Latitude
- Kolom H: Longitude

Lalu save as CSV.

### 6. File Template

Lihat file `pendidikan_sample.csv` sebagai contoh format yang benar.
