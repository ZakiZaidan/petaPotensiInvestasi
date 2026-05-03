# BUKU PETUNJUK PENGGUNAAN SISTEM (USER MANUAL)

# PORTAL POTENSI INVESTASI BALIKPAPAN

**Tahun 2026**

---

## DAFTAR ISI

- [BAB 1 – PENDAHULUAN](#bab-1--pendahuluan)
  - [1.1. Tujuan Pembuatan Dokumen](#11-tujuan-pembuatan-dokumen)
  - [1.2. Deskripsi Umum](#12-deskripsi-umum)
    - [1.2.1. Deskripsi Umum Sistem](#121-deskripsi-umum-sistem)
    - [1.2.2. Deskripsi Umum Kebutuhan Sistem](#122-deskripsi-umum-kebutuhan-sistem)
  - [1.3. Deskripsi Dokumen (Ikhtisar)](#13-deskripsi-dokumen-ikhtisar)
- [BAB 2 – SOP](#bab-2--sop)
  - [2.1. Perangkat Lunak](#21-perangkat-lunak)
  - [2.2. Perangkat Keras](#22-perangkat-keras)
  - [2.3. Pengguna Sistem](#23-pengguna-sistem)
- [BAB 3 – MENU DAN CARA PENGGUNAAN](#bab-3--menu-dan-cara-penggunaan)
  - [3.1. Cara Penggunaan Publik (Calon Investor)](#31-cara-penggunaan-publik-calon-investor)
    - [3.1.1. Halaman Utama (Beranda)](#311-halaman-utama-beranda)
    - [3.1.2. Halaman Profil Daerah](#312-halaman-profil-daerah)
    - [3.1.3. Halaman Peluang Investasi](#313-halaman-peluang-investasi)
    - [3.1.4. Halaman Detail Peluang Investasi](#314-halaman-detail-peluang-investasi)
    - [3.1.5. Halaman Infrastruktur](#315-halaman-infrastruktur)
    - [3.1.6. Halaman Peta Interaktif](#316-halaman-peta-interaktif)
    - [3.1.7. Halaman Regulasi](#317-halaman-regulasi)
    - [3.1.8. Halaman Kalkulator Investasi](#318-halaman-kalkulator-investasi)
    - [3.1.9. Halaman Kontak](#319-halaman-kontak)
    - [3.1.10. Fitur Chatbot AI](#3110-fitur-chatbot-ai)
  - [3.2. Cara Penggunaan Administrator](#32-cara-penggunaan-administrator)
    - [3.2.1. Halaman Login](#321-halaman-login)
    - [3.2.2. Dashboard Utama](#322-dashboard-utama)
    - [3.2.3. Manajemen Infrastruktur](#323-manajemen-infrastruktur)
    - [3.2.4. Manajemen Peluang Investasi](#324-manajemen-peluang-investasi)
    - [3.2.5. Manajemen Regulasi](#325-manajemen-regulasi)
    - [3.2.6. Manajemen Statistik](#326-manajemen-statistik)
    - [3.2.7. Manajemen Kecamatan](#327-manajemen-kecamatan)
    - [3.2.8. Manajemen Pesan Kontak](#328-manajemen-pesan-kontak)
    - [3.2.9. Manajemen Chatbot & Training Data](#329-manajemen-chatbot--training-data)

---

## BAB 1 – PENDAHULUAN

### 1.1. Tujuan Pembuatan Dokumen

Dokumen user manual Portal Potensi Investasi Balikpapan ini dibuat dengan tujuan sebagai berikut:

a. Menggambarkan dan menjelaskan tata cara penggunaan fitur-fitur portal, baik untuk masyarakat umum (calon investor) maupun administrator.

b. Sebagai panduan teknis operasional untuk mengeksplorasi data infrastruktur, peluang investasi, peta interaktif, profil daerah, regulasi, kalkulator investasi, dan penggunaan Chatbot AI.

**Pihak-pihak yang berkepentingan dan berhak menggunakan dokumen ini yaitu:**

a. **Calon Investor / Masyarakat Umum** — menggunakan dokumen ini sebagai panduan pencarian informasi investasi, eksplorasi peta, perhitungan kalkulator investasi, serta interaksi dengan Chatbot AI.

b. **Administrator** — menggunakan dokumen ini sebagai panduan pengelolaan data sistem (infrastruktur, peluang investasi, regulasi, statistik, kecamatan), operasional dashboard, manajemen pesan kontak, serta training data Chatbot AI.

---

### 1.2. Deskripsi Umum

#### 1.2.1. Deskripsi Umum Sistem

Portal Potensi Investasi Balikpapan adalah sistem informasi berbasis web yang dikembangkan untuk memberikan informasi lengkap tentang potensi investasi di Kota Balikpapan. Sistem ini dibangun menggunakan teknologi modern:

| Komponen       | Teknologi                              |
| -------------- | -------------------------------------- |
| Backend        | Laravel (PHP Framework)                |
| Frontend       | React.js dengan TypeScript             |
| Bridge         | Inertia.js (SPA-like experience)       |
| Peta           | Leaflet.js dengan Marker Clustering    |
| Grafik         | Recharts (visualisasi data)            |
| AI Chatbot     | Google Gemini AI                       |
| Styling        | Tailwind CSS                           |

**Fitur utama sistem meliputi:**
- **Beranda** — Statistik terkini dan peluang investasi unggulan
- **Profil Daerah** — Data kecamatan, populasi, grafik, dan ringkasan wilayah
- **Peluang Investasi** — Daftar peluang investasi dengan filter sektor dan status
- **Infrastruktur** — Data infrastruktur dalam 6 kategori (bandara, hotel, pariwisata, pelabuhan, pendidikan, rumah sakit)
- **Peta Interaktif** — Peta berbasis Leaflet dengan marker, filter, pencarian, dan mode fullscreen
- **Regulasi** — Kumpulan regulasi daerah (Perda, Perwali, SK, SOP) lengkap dengan PDF
- **Kalkulator Investasi** — Perhitungan estimasi biaya investasi (IMB, retribusi, AMDAL)
- **Kontak** — Formulir hubungi kami untuk investor
- **Chatbot AI** — Asisten virtual berbasis Gemini AI dengan feedback system
- **Panel Admin** — Dashboard lengkap untuk manajemen seluruh data sistem
- **Multi-Bahasa** — Dukungan internasionalisasi (multilingual)

#### 1.2.2. Deskripsi Umum Kebutuhan Sistem

Portal ini berbasis web (_web-based_) dan dapat diakses dari berbagai platform tanpa perlu melakukan instalasi aplikasi tambahan di sisi pengguna akhir. Pengguna hanya memerlukan perangkat dengan koneksi internet dan aplikasi penjelajah web (_web browser_) yang kompatibel.

---

### 1.3. Deskripsi Dokumen (Ikhtisar)

Dokumen ini dibuat untuk memberikan panduan penggunaan Portal Potensi Investasi Balikpapan. Dokumen ini berisikan informasi sebagai berikut:

| Bab                          | Isi                                                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **BAB 1 – Pendahuluan**      | Informasi umum meliputi tujuan dokumen, deskripsi umum sistem, dan ikhtisar dokumen.                       |
| **BAB 2 – SOP**              | Perangkat yang dibutuhkan meliputi perangkat lunak, perangkat keras, dan kualifikasi pengguna.              |
| **BAB 3 – Menu & Penggunaan**| Panduan langkah demi langkah beserta ilustrasi untuk role Pengguna Publik dan Administrator.                |

---

## BAB 2 – SOP

### 2.1. Perangkat Lunak

Perangkat lunak yang digunakan untuk mengakses sistem ini adalah:

| No | Perangkat Lunak                          | Keterangan                                                    |
| -- | ---------------------------------------- | ------------------------------------------------------------- |
| 1  | **Web Browser**                          | Google Chrome, Mozilla Firefox, Safari, atau Microsoft Edge versi terbaru |
| 2  | **Sistem Operasi**                       | Windows, macOS, Linux, Android, atau iOS                      |
| 3  | **JavaScript**                           | Harus diaktifkan pada browser (biasanya sudah aktif secara default)     |

### 2.2. Perangkat Keras

Perangkat keras yang digunakan untuk mengakses sistem ini adalah:

| No | Perangkat Keras                          | Keterangan                                                    |
| -- | ---------------------------------------- | ------------------------------------------------------------- |
| 1  | **PC / Laptop / Tablet / Smartphone**    | Terhubung dengan jaringan internet yang stabil                |
| 2  | **Mouse / Touchpad / Layar Sentuh**      | Peralatan antarmuka untuk navigasi                            |
| 3  | **Monitor / Layar Perangkat**            | Peralatan antarmuka visual, disarankan resolusi minimal 1024×768 |
| 4  | **Keyboard**                             | Untuk input data pencarian, formulir, atau mengobrol dengan Chatbot |

### 2.3. Pengguna Sistem

Pengguna yang akan menggunakan sistem ini terbagi menjadi dua kelompok:

| No | Peran                               | Kualifikasi                                                                                     |
| -- | ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| 1  | **Pengguna Publik (Calon Investor)**| Tidak memerlukan pemahaman teknis khusus; cukup memiliki pemahaman dasar navigasi website (scrolling, klik, dan input teks) |
| 2  | **Administrator**                   | Memiliki pemahaman tentang manajemen data (CRUD), pengunggahan berkas, pengelolaan dashboard analitik, dan training data Chatbot AI |

---

## BAB 3 – MENU DAN CARA PENGGUNAAN

### 3.1. Cara Penggunaan Publik (Calon Investor)

Pada bagian ini akan dijelaskan mengenai tata cara penggunaan Portal bagi publik **tanpa perlu melakukan login**. Portal dapat diakses langsung melalui URL portal.

#### Navigasi Umum

Setiap halaman publik memiliki komponen navigasi yang konsisten:

- **Top Bar** — Menampilkan nomor telepon dan email kontak pemerintah Kota Balikpapan, serta **pemilih bahasa** (Language Switcher) untuk mengubah bahasa tampilan.
- **Navbar Utama** — Terdapat logo portal dan menu navigasi: **Beranda**, **Profil Daerah**, **Peluang Investasi**, **Infrastruktur**, **Regulasi**, dan **Kontak**. Menu yang sedang aktif ditandai dengan warna biru.
- **Footer** — Informasi hak cipta dan tautan terkait.
- **Chatbot AI** — Ikon chatbot mengambang di pojok kanan bawah layar, tersedia di semua halaman.

> 📸 **Screenshot yang dibutuhkan:** Tampilan Navbar dan Top Bar portal
>
> **Lokasi:** Bagian atas halaman portal mana saja (misal Beranda)

---

#### 3.1.1. Halaman Utama (Beranda)

**Rute:** `/investasi`

Halaman Beranda merupakan halaman pertama yang dilihat oleh pengunjung portal. Halaman ini menampilkan:

1. **Hero Section** — Area banner utama dengan judul portal dan ajakan untuk mengeksplorasi peluang investasi di Balikpapan.

2. **Statistik Terkini** — Kartu-kartu statistik yang menampilkan data penting daerah, masing-masing dengan ikon representatif:
   - PDRB (Produk Domestik Regional Bruto)
   - Jumlah penduduk
   - Jumlah fasilitas kesehatan
   - Luas wilayah
   - Dan statistik lainnya yang dikelola oleh admin

3. **Peluang Investasi Unggulan** — Daftar kartu peluang investasi terpilih yang menampilkan:
   - Gambar (jika tersedia)
   - Judul proyek investasi
   - Sektor (ditandai dengan warna: Pariwisata=hijau, Industri=biru, Perdagangan=kuning, Jasa=ungu, Properti=merah, Infrastruktur=cyan)
   - Estimasi nilai investasi dalam format Rupiah
   - Lokasi

4. **Navigasi Cepat** — Tombol-tombol menuju halaman utama lainnya: Peta Interaktif, Infrastruktur, Regulasi, dan Kalkulator.

**Langkah penggunaan:**
1. Kunjungi URL portal. Anda akan langsung diarahkan ke halaman Beranda.
2. Scroll ke bawah untuk melihat statistik dan peluang investasi unggulan.
3. Klik pada kartu peluang investasi untuk melihat detail.
4. Gunakan tombol navigasi cepat atau menu navbar untuk berpindah halaman.

> 📸 **Screenshot 1:** Tampilan Hero Section halaman Beranda
>
> **Lokasi:** Bagian atas halaman `/investasi`

![sct](sct1.png)

> 📸 **Screenshot 2:** Kartu statistik dan peluang investasi unggulan
>
> **Lokasi:** Bagian tengah-bawah halaman `/investasi`
![sct](sct2.png)
---

#### 3.1.2. Halaman Profil Daerah

**Rute:** `/investasi/profil-daerah`

Halaman Profil Daerah menyajikan informasi komprehensif tentang Kota Balikpapan dalam bentuk visualisasi data. Halaman ini menampilkan:

1. **Ringkasan Wilayah** — Empat kartu ringkasan utama:
   - Total Populasi
   - Total Luas Wilayah (km²)
   - Kepadatan Penduduk (jiwa/km²)
   - Jumlah Kecamatan

2. **Grafik Populasi per Kecamatan** — Diagram batang (Bar Chart) yang menampilkan perbandingan populasi antar kecamatan menggunakan Recharts, dilengkapi dengan tooltip interaktif.

3. **Grafik Kepadatan Penduduk** — Diagram area (Area Chart) menampilkan kepadatan penduduk per kecamatan.

4. **Data Infrastruktur** — Ringkasan jumlah infrastruktur berdasarkan kategori:
   - Bandara, Hotel, Pariwisata, Pelabuhan, Pendidikan, Rumah Sakit

5. **Statistik Daerah** — Data statistik tambahan yang dikelola oleh admin (PDRB, investasi realisasi, dll).

6. **Tabel Kecamatan** — Tabel detail seluruh kecamatan yang memuat nama, populasi, dan luas wilayah.

**Langkah penggunaan:**
1. Dari Navbar, klik menu **"Profil Daerah"**.
2. Scroll ke bawah untuk melihat ringkasan, grafik, dan tabel data.
3. Arahkan kursor (hover) pada grafik untuk melihat detail angka melalui tooltip.

> 📸 **Screenshot 3:** Ringkasan wilayah dan grafik populasi
>
> **Lokasi:** Halaman `/investasi/profil-daerah` bagian atas dan tengah

![sct](sct3.png)

> 📸 **Screenshot 4:** Grafik kepadatan penduduk dan tabel kecamatan
>
> **Lokasi:** Halaman `/investasi/profil-daerah` bagian bawah

![sct](sct4.png)


---

#### 3.1.3. Halaman Peluang Investasi

**Rute:** `/investasi/peluang`

Halaman ini menampilkan daftar seluruh peluang investasi yang tersedia di Kota Balikpapan.

1. **Filter Sektor** — Tombol-tombol filter di bagian atas untuk menyaring peluang berdasarkan sektor:
   - 🌴 Pariwisata (hijau)
   - 🏭 Industri (biru)
   - 🛒 Perdagangan (kuning)
   - 💼 Jasa (ungu)
   - 🏠 Properti (merah)
   - 🏗️ Infrastruktur (cyan)

2. **Kartu Peluang Investasi** — Setiap kartu menampilkan:
   - Gambar proyek (jika tersedia)
   - Judul proyek
   - Badge sektor dengan warna
   - Badge status: **Tersedia** (hijau), **Proses** (kuning), **Terealisasi** (biru)
   - Nilai estimasi investasi (format Rupiah)
   - Luas lahan (jika tersedia)
   - Lokasi dan nama kecamatan
   - Tombol **"Lihat Detail"** untuk membuka halaman detail

**Langkah penggunaan:**
1. Dari Navbar, klik menu **"Peluang Investasi"**.
2. Gunakan tombol filter sektor di bagian atas untuk menyaring peluang berdasarkan kategori yang diinginkan.
3. Scroll daftar kartu peluang investasi.
4. Klik **"Lihat Detail"** pada kartu yang diminati untuk melihat informasi lengkap.

> 📸 **Screenshot 5:** Daftar peluang investasi dengan filter sektor
>
> **Lokasi:** Halaman `/investasi/peluang`

![sct](sct5.png)


---

#### 3.1.4. Halaman Detail Peluang Investasi

**Rute:** `/investasi/peluang/{id}`

Halaman detail menampilkan informasi lengkap tentang satu peluang investasi tertentu:

1. **Informasi Umum:**
   - Judul proyek
   - Kode KBU (Klasifikasi Baku Usaha) jika tersedia
   - Tahun
   - Sektor
   - Deskripsi dan deskripsi lengkap

2. **Analisis Keuangan:**
   - Nilai Investasi (Rupiah)
   - IRR (Internal Rate of Return) — persentase
   - NPV (Net Present Value) — Rupiah
   - Payback Period — tahun

3. **Informasi Lokasi:**
   - Alamat/lokasi
   - Nama kecamatan
   - Luas lahan (m²)
   - Koordinat GPS (latitude & longitude)

4. **Status Proyek** — Tersedia / Proses / Terealisasi

5. **Gambar & Dokumentasi** — Foto proyek dan dokumen pendukung (jika tersedia)

6. **Tombol Kembali** — Untuk kembali ke daftar peluang investasi

**Langkah penggunaan:**
1. Dari halaman daftar Peluang Investasi, klik **"Lihat Detail"** pada kartu yang diminati.
2. Baca informasi umum, analisis keuangan, dan detail lokasi.
3. Jika tersedia, unduh dokumen pendukung.
4. Klik tombol **"Kembali"** untuk kembali ke daftar.

> 📸 **Screenshot 6:** Halaman detail peluang investasi
>
> **Lokasi:** Halaman `/investasi/peluang/{id}` (pilih salah satu peluang yang ada datanya)

![sct](sct6.png)

---

#### 3.1.5. Halaman Infrastruktur

**Rute:** `/investasi/infrastruktur`

Halaman ini menampilkan data infrastruktur yang tersedia di Kota Balikpapan.

1. **Tab Kategori** — Tombol filter untuk memilih kategori infrastruktur:

   | Kategori       | Ikon   | Warna    |
   | -------------- | ------ | -------- |
   | Bandara        | ✈️     | Biru     |
   | Hotel          | 🏨     | Ungu     |
   | Pariwisata     | 🌴     | Hijau    |
   | Pelabuhan      | 🚢     | Teal     |
   | Pendidikan     | 🎓     | Kuning   |
   | Rumah Sakit    | ❤️     | Merah    |

   Setiap tombol kategori menampilkan jumlah data di dalamnya.

2. **Kartu Infrastruktur** — Setiap kartu menampilkan:
   - Gambar (jika tersedia)
   - Nama infrastruktur
   - Sub-kategori (jika ada)
   - Alamat
   - Kecamatan
   - Nomor telepon dan website (jika tersedia)
   - Deskripsi

**Langkah penggunaan:**
1. Dari Navbar, klik menu **"Infrastruktur"**.
2. Klik salah satu tombol kategori di bagian atas untuk memfilter jenis infrastruktur.
3. Scroll untuk melihat daftar kartu infrastruktur pada kategori terpilih.

> 📸 **Screenshot 7:** Halaman infrastruktur dengan tab kategori
>
> **Lokasi:** Halaman `/investasi/infrastruktur`

![sct](sct7.png)

---

#### 3.1.6. Halaman Peta Interaktif

**Rute:** `/investasi/peta`

Halaman Peta Interaktif merupakan fitur utama portal yang menampilkan visualisasi geospasial seluruh data infrastruktur dan peluang investasi.

1. **Peta Leaflet** — Peta interaktif dengan tampilan OpenStreetMap yang berpusat pada Kota Balikpapan. Fitur-fitur peta meliputi:
   - **Zoom in/out** — Gunakan tombol +/- atau scroll mouse
   - **Drag/pan** — Klik dan geser peta untuk berpindah area
   - **Marker cluster** — Titik-titik lokasi dikelompokkan otomatis saat zoom out, dan tersebar saat zoom in
   - **Popup informasi** — Klik pada marker untuk melihat detail lokasi

2. **Panel Filter (sisi kiri)** — Panel kontrol untuk memfilter tampilan marker:

   **Filter Kategori Infrastruktur:**
   | Kategori       | Ikon Marker |
   | -------------- | ----------- |
   | Bandara        | ✈️          |
   | Hotel          | 🏨          |
   | Pariwisata     | 🌴          |
   | Pelabuhan      | 🚢          |
   | Pendidikan     | 🎓          |
   | Rumah Sakit    | ❤️          |

   **Filter Sektor Peluang Investasi:**
   - Pariwisata, Industri, Perdagangan, Jasa, Properti, Infrastruktur

   Klik pada nama kategori/sektor untuk menampilkan atau menyembunyikan marker terkait.

3. **Kontrol Peta (pojok kanan atas):**
   - **Fullscreen** — Memperbesar peta ke layar penuh
   - **Reset** — Mengembalikan peta ke posisi dan zoom awal
   - **Locate** — Mendeteksi dan menunjukkan lokasi Anda saat ini pada peta
   - **Export** — Mengekspor tampilan peta

4. **Search Bar** — Kolom pencarian di bagian atas untuk mencari lokasi infrastruktur atau peluang investasi berdasarkan nama. Hasil pencarian akan menggerakkan peta ke lokasi yang dipilih.

5. **Panel Statistik** — Panel ringkasan jumlah data per kategori.

**Langkah penggunaan:**
1. Dari Navbar atau tombol navigasi cepat, pilih **"Peta Interaktif"** (atau kunjungi `/investasi/peta`).
2. Gunakan panel filter di sebelah kiri untuk menampilkan/menyembunyikan kategori tertentu.
3. Klik pada marker (pin) di peta untuk melihat informasi detail lokasi tersebut.
4. Gunakan search bar untuk mencari lokasi tertentu berdasarkan nama.
5. Gunakan tombol kontrol peta (fullscreen, reset, locate) sesuai kebutuhan.
6. Zoom in untuk melihat marker yang terkelompok secara detail.

> 📸 **Screenshot 8:** Tampilan peta interaktif dengan filter kategori aktif
>
> **Lokasi:** Halaman `/investasi/peta`

![sct](sct8.png)


> 📸 **Screenshot 9:** Popup detail marker saat diklik pada peta
>
> **Lokasi:** Halaman `/investasi/peta`, klik salah satu marker

![sct](sct9.png)

---

#### 3.1.7. Halaman Regulasi

**Rute:** `/investasi/regulasi`

Halaman ini menampilkan kumpulan regulasi terkait investasi di Kota Balikpapan.

1. **Kolom Pencarian** — Input pencarian untuk mencari regulasi berdasarkan nomor, judul, atau ringkasan.

2. **Filter Jenis Regulasi:**
   | Jenis     | Label                 | Warna   |
   | --------- | --------------------- | ------- |
   | perda     | Peraturan Daerah      | Biru    |
   | perwali   | Peraturan Walikota    | Hijau   |
   | sk        | Surat Keputusan       | Kuning  |
   | sop       | SOP                   | Ungu    |

3. **Kartu Regulasi** — Setiap kartu menampilkan:
   - Badge jenis regulasi (berwarna)
   - Nomor regulasi
   - Judul regulasi
   - Tanggal ditetapkan
   - Ringkasan isi (jika ada)
   - Tombol **"Lihat PDF"** untuk membuka dokumen (jika tersedia)
   - Tombol **"Unduh"** untuk mengunduh PDF
   - Tombol **"Link Eksternal"** untuk mengunjungi sumber luar (jika tersedia)

**Langkah penggunaan:**
1. Dari Navbar, klik menu **"Regulasi"**.
2. Gunakan kolom pencarian untuk mencari regulasi tertentu.
3. Klik filter jenis untuk menyaring berdasarkan tipe regulasi.
4. Klik **"Lihat PDF"** untuk membaca dokumen, atau **"Unduh"** untuk mengunduhnya.

> 📸 **Screenshot 10:** Halaman regulasi dengan daftar kartu regulasi
>
> **Lokasi:** Halaman `/investasi/regulasi`

---

#### 3.1.8. Halaman Kalkulator Investasi

**Rute:** `/investasi/kalkulator`

Halaman Kalkulator Investasi menyediakan alat bantu untuk mengestimasi biaya-biaya awal investasi di Kota Balikpapan.

1. **Formulir Input:**
   - **Jenis Usaha** — Pilihan dropdown berupa:
     - 🏨 Hotel & Penginapan
     - 🛒 Restoran & Kuliner
     - 🏭 Industri & Manufaktur
     - 🏗️ Properti & Real Estate
     - 💼 Jasa & Perkantoran
     - 🌴 Pariwisata & Hiburan
   - **Estimasi Investasi** — Input nominal estimasi biaya investasi dalam Rupiah
   - **Luas Lahan** — Input estimasi luas lahan dalam m² (opsional)

2. **Hasil Perhitungan:**
   Setelah menekan tombol **"Hitung"**, sistem akan menampilkan:
   - **Biaya IMB** (Izin Mendirikan Bangunan)
   - **Biaya Retribusi**
   - **Biaya AMDAL** (Analisis Mengenai Dampak Lingkungan)
   - **Total Estimasi Biaya**

   Seluruh hasil ditampilkan dalam format Rupiah.

3. **Tombol Reset** — Untuk mengosongkan formulir dan hasil perhitungan.

**Langkah penggunaan:**
1. Dari halaman Beranda atau menu navigasi, klik **"Kalkulator Investasi"** (atau kunjungi `/investasi/kalkulator`).
2. Pilih **Jenis Usaha** dari dropdown.
3. Masukkan **Estimasi Investasi** dalam Rupiah.
4. (Opsional) Masukkan **Luas Lahan** dalam m².
5. Klik tombol **"Hitung"**.
6. Sistem akan menampilkan rincian estimasi biaya (IMB, Retribusi, AMDAL, Total).
7. Klik **"Reset"** untuk menghitung ulang dengan data baru.

> 📸 **Screenshot 11:** Formulir kalkulator investasi
>
> **Lokasi:** Halaman `/investasi/kalkulator` (tampilkan form kosong)
---

#### 3.1.9. Halaman Kontak

**Rute:** `/investasi/kontak`

Halaman Kontak menyediakan formulir bagi calon investor untuk menghubungi pihak pemerintah Kota Balikpapan.

1. **Informasi Kontak** — Menampilkan:
   - 📍 Alamat kantor DPMPTSP Kota Balikpapan
   - 📞 Nomor telepon
   - ✉️ Alamat email
   - 🕐 Jam operasional
   - 🌐 Website dan media sosial (Facebook, Instagram, Twitter)

2. **Formulir Kontak:**
   - **Nama Lengkap** — Wajib diisi
   - **Email** — Wajib diisi (harus format email valid)
   - **Subjek** — Wajib diisi
   - **Pesan** — Wajib diisi (textarea untuk pesan detail)
   - Tombol **"Kirim Pesan"**

3. **Notifikasi** — Setelah pengiriman berhasil, sistem menampilkan notifikasi sukses menggunakan SweetAlert (popup konfirmasi yang menarik).

**Langkah penggunaan:**
1. Dari Navbar, klik menu **"Kontak"**.
2. Baca informasi kontak di sisi kiri halaman.
3. Isi formulir di sisi kanan: Nama Lengkap, Email, Subjek, dan Pesan.
4. Klik tombol **"Kirim Pesan"**.
5. Jika berhasil, akan muncul popup notifikasi sukses.
6. Jika terdapat kesalahan validasi, pesan error akan ditampilkan di bawah field yang bermasalah.

> 📸 **Screenshot 12:** Halaman kontak (informasi kontak dan formulir)
>
> **Lokasi:** Halaman `/investasi/kontak`



---

#### 3.1.10. Fitur Chatbot AI

**Lokasi:** Ikon mengambang di pojok kanan bawah layar (tersedia di seluruh halaman)

Chatbot AI adalah asisten virtual cerdas yang didukung oleh **Google Gemini AI**. Chatbot ini dapat membantu pengunjung mendapatkan informasi seputar potensi investasi, regulasi, dan informasi umum terkait Kota Balikpapan.

1. **Membuka Chatbot:**
   - Klik ikon 💬 (message bubble) berwarna biru di pojok kanan bawah layar.
   - Jendela percakapan akan terbuka.

2. **Antarmuka Chat:**
   - Pesan dari AI ditampilkan di sisi kiri (ditandai ikon 🤖 Bot).
   - Pesan dari pengguna ditampilkan di sisi kanan (ditandai ikon 👤 User).
   - Setiap pesan memiliki timestamp (waktu pengiriman).

3. **Mengirim Pertanyaan:**
   - Ketikkan pertanyaan di kolom input di bagian bawah jendela chat.
   - Tekan tombol **Send** (ikon kirim) atau tekan **Enter** pada keyboard.
   - Tunggu beberapa saat hingga AI memproses dan memberikan jawaban.

4. **Memberikan Feedback:**
   - Pada setiap jawaban AI, terdapat tombol:
     - 👍 **Thumbs Up** — Jika jawaban membantu
     - 👎 **Thumbs Down** — Jika jawaban kurang membantu
   - Feedback ini membantu meningkatkan kualitas respon Chatbot.

5. **Menutup Chatbot:**
   - Klik tombol ✕ (close) di pojok kanan atas jendela chat.

**Langkah penggunaan:**
1. Klik ikon chatbot 💬 di pojok kanan bawah layar mana saja.
2. Ketikkan pertanyaan, misalnya: _"Apa saja peluang investasi di sektor pariwisata?"_
3. Tekan Enter atau klik tombol kirim.
4. Baca jawaban dari AI.
5. Berikan feedback dengan menekan tombol 👍 atau 👎.
6. Lanjutkan percakapan atau tutup jendela chat.

> 📸 **Screenshot 13:** Jendela chatbot AI terbuka dengan percakapan
>
> **Lokasi:** Pojok kanan bawah layar, setelah klik ikon chatbot dan kirim satu pertanyaan

![sct](sct13.png)

---

### 3.2. Cara Penggunaan Administrator

Pada bagian ini akan dijelaskan tata cara penggunaan bagi staf pengelola (Admin) yang **memerlukan login** untuk masuk ke sistem. Panel admin diakses melalui rute `/admin/investasi`.

#### Layout Admin

Panel admin memiliki layout khusus yang terdiri dari:
- **Sidebar** (sisi kiri) — Menu navigasi utama berwarna gelap (dark theme) dengan menu:
  1. 📊 Dashboard
  2. 🏢 Infrastruktur
  3. 💡 Peluang Investasi
  4. 📄 Regulasi
  5. 📈 Statistik
  6. 📍 Kecamatan
  7. 💬 Pesan Kontak
  8. 🤖 Training Chatbot

  Serta **Quick Links** menuju Portal Investasi dan Peta Interaktif, dan tombol **Logout**.

- **Top Bar** (atas) — Menampilkan judul halaman yang sedang aktif, deskripsi, dan informasi user admin.

---

#### 3.2.1. Halaman Login

**Rute:** `/login`

Halaman Login digunakan oleh administrator untuk mengakses Panel Admin.

1. **Formulir Login:**
   - **Email address** — Masukkan alamat email yang terdaftar
   - **Password** — Masukkan kata sandi
   - **Remember me** — Centang untuk mengingat sesi login
   - Tombol **"Log in"**

2. **Fitur Tambahan:**
   - **Forgot password?** — Tautan untuk mereset kata sandi jika lupa
   - **Sign up** — Tautan untuk mendaftar akun baru (jika diaktifkan)

3. **Two-Factor Authentication (2FA):**
   - Jika 2FA diaktifkan pada akun, setelah memasukkan email dan password, Anda akan diarahkan ke halaman verifikasi kode OTP.
   - Masukkan kode 6 digit dari aplikasi autentikator (seperti Google Authenticator).
   - Atau gunakan **Recovery Code** jika tidak bisa mengakses aplikasi autentikator.

**Langkah penggunaan:**
1. Kunjungi halaman `/login`.
2. Masukkan **Email** dan **Password**.
3. (Opsional) Centang **"Remember me"** untuk menjaga sesi login.
4. Klik tombol **"Log in"**.
5. Jika 2FA aktif, masukkan kode dari aplikasi autentikator.
6. Setelah berhasil login, Anda akan diarahkan ke Dashboard Admin.

> 📸 **Screenshot 14:** Halaman login admin
>
> **Lokasi:** Halaman `/login`

![sct](sct14.png)


---

#### 3.2.2. Dashboard Utama

**Rute:** `/admin/investasi`

Dashboard Utama adalah halaman pertama yang ditampilkan setelah admin berhasil login. Halaman ini memberikan gambaran ringkasan seluruh data dalam sistem.

1. **Ringkasan Data** — Kartu-kartu statistik yang menampilkan jumlah data di setiap modul:

   | Modul              | Ikon   | Warna    |
   | ------------------ | ------ | -------- |
   | Infrastruktur      | 🏢     | Biru     |
   | Peluang Investasi  | 💡     | Hijau    |
   | Regulasi           | 📄     | Ungu     |
   | Statistik          | 📈     | Kuning   |
   | Kecamatan          | 📍     | Merah    |
   | Pesan Kontak       | 💬     | Indigo   |

   Kartu Pesan Kontak juga menampilkan **badge merah** dengan jumlah pesan yang belum dibaca.

2. **Kelola Data** — Tautan cepat menuju halaman manajemen masing-masing modul. Setiap tautan menampilkan ikon, nama modul, dan jumlah data yang tersedia.

**Langkah penggunaan:**
1. Setelah login, Anda langsung berada di halaman Dashboard.
2. Lihat kartu ringkasan data untuk mengetahui jumlah data per modul.
3. Klik pada tautan di bagian "Kelola Data" untuk langsung menuju halaman manajemen modul yang diinginkan.

> 📸 **Screenshot 15:** Dashboard admin dengan ringkasan data dan kelola data
>
> **Lokasi:** Halaman `/admin/investasi`

![sct](sct15.png)

---

#### 3.2.3. Manajemen Infrastruktur

**Rute:** `/admin/investasi/infrastruktur`

Halaman ini digunakan untuk mengelola data infrastruktur (CRUD: Create, Read, Update, Delete).

1. **Tabel Data Infrastruktur** — Menampilkan seluruh data dalam format tabel dengan kolom:
   - Nama
   - Kategori (dengan ikon)
   - Sub-kategori
   - Alamat
   - Kecamatan
   - Aksi (Edit / Hapus)

2. **Tambah Data Baru:**
   - Klik tombol **"+ Tambah Data"** di pojok kanan atas.
   - Modal form akan muncul dengan field:
     - **Nama** — Nama infrastruktur
     - **Kategori** — Dropdown (Bandara, Hotel, Pariwisata, Pelabuhan, Pendidikan, Rumah Sakit)
     - **Sub-kategori** — Teks opsional
     - **Alamat** — Teks opsional
     - **Latitude & Longitude** — Koordinat GPS
     - **Kecamatan** — Dropdown (dari data kecamatan yang ada)
     - **Telepon** — Nomor opsional
     - **Website** — URL opsional
     - **Deskripsi** — Teks opsional
     - **Gambar** — Upload file gambar
   - Klik **"Simpan"** untuk menyimpan data.

3. **Edit Data:**
   - Klik ikon ✏️ (Edit) pada baris data yang ingin diubah.
   - Modal form akan muncul dengan data yang sudah terisi.
   - Ubah field yang diperlukan, lalu klik **"Simpan"**.

4. **Hapus Data:**
   - Klik ikon 🗑️ (Delete) pada baris data yang ingin dihapus.
   - Konfirmasi penghapusan akan muncul.

**Langkah penggunaan:**
1. Dari sidebar, klik menu **"Infrastruktur"**.
2. Lihat daftar data infrastruktur pada tabel.
3. Untuk menambah: klik **"+ Tambah Data"**, isi formulir, klik **"Simpan"**.
4. Untuk mengedit: klik ikon ✏️, ubah data, klik **"Simpan"**.
5. Untuk menghapus: klik ikon 🗑️, konfirmasi penghapusan.

> 📸 **Screenshot 16:** Tabel data infrastruktur admin
>
> **Lokasi:** Halaman `/admin/investasi/infrastruktur`

![sct](sct16.png)

> 📸 **Screenshot 17:** Modal form tambah/edit infrastruktur
>
> **Lokasi:** Halaman `/admin/investasi/infrastruktur`, setelah klik "Tambah Data"

![sct](sct17.png)

---

#### 3.2.4. Manajemen Peluang Investasi

**Rute:** `/admin/investasi/peluang`

Halaman ini digunakan untuk mengelola data peluang investasi.

1. **Tabel Data Peluang** — Menampilkan:
   - Judul
   - KBU (Klasifikasi Baku Usaha)
   - Tahun
   - Sektor
   - Nilai Investasi
   - Lokasi
   - Status
   - Aksi (Edit / Hapus)

2. **Tambah Data Baru:**
   - Klik **"+ Tambah Data"**.
   - Form berisi field:
     - **Judul** — Nama proyek investasi
     - **KBU** — Kode klasifikasi usaha (opsional)
     - **Tahun** — Tahun proyek
     - **Sektor** — Dropdown (Pariwisata, Industri, Perdagangan, Jasa, Properti, Infrastruktur)
     - **Deskripsi** — Deskripsi singkat
     - **Deskripsi Lengkap** — Deskripsi detail (opsional)
     - **Nilai Investasi** — Nominal dalam Rupiah
     - **IRR** — Internal Rate of Return (%, opsional)
     - **NPV** — Net Present Value (Rp, opsional)
     - **Payback Period** — Dalam tahun (opsional)
     - **Luas Lahan** — Dalam m² (opsional)
     - **Lokasi** — Alamat/area
     - **Latitude & Longitude** — Koordinat GPS
     - **Kecamatan** — Dropdown
     - **Status** — Dropdown (Tersedia, Proses, Terealisasi)
     - **Gambar** — Upload file gambar
   - Klik **"Simpan"** untuk menyimpan.

3. **Edit & Hapus** — Sama seperti manajemen infrastruktur.

> 📸 **Screenshot 18:** Tabel data peluang investasi admin
>
> **Lokasi:** Halaman `/admin/investasi/peluang`

![sct](sct18.png)

> 📸 **Screenshot 19:** Form tambah/edit peluang investasi
>
> **Lokasi:** Halaman `/admin/investasi/peluang`, setelah klik "Tambah Data"
![sct](sct19.png)

---

#### 3.2.5. Manajemen Regulasi

**Rute:** `/admin/investasi/regulasi`

Halaman ini digunakan untuk mengelola data regulasi.

1. **Tabel Data Regulasi** — Menampilkan:
   - Nomor regulasi
   - Judul
   - Jenis (Perda / Perwali / SK / SOP)
   - Tanggal ditetapkan
   - File PDF (ada/tidak)
   - Aksi (Edit / Hapus)

2. **Tambah Data Baru:**
   - Klik **"+ Tambah Data"**.
   - Form berisi field:
     - **Nomor** — Nomor regulasi
     - **Judul** — Judul regulasi
     - **Jenis** — Dropdown (Peraturan Daerah, Peraturan Walikota, Surat Keputusan, SOP)
     - **Ringkasan** — Ringkasan isi regulasi (opsional)
     - **File PDF** — Upload file PDF regulasi
     - **Link Eksternal** — URL sumber luar (opsional)
     - **Tanggal Ditetapkan** — Input tanggal
   - Klik **"Simpan"**.

3. **Fitur Tambahan:**
   - 👁️ **Preview PDF** — Melihat pratinjau file PDF yang sudah diunggah
   - ⬇️ **Download PDF** — Mengunduh file PDF

> 📸 **Screenshot 20:** Tabel data regulasi admin
>
> **Lokasi:** Halaman `/admin/investasi/regulasi`

![sct](sct20.png)

> 📸 **Screenshot 21:** Form tambah/edit regulasi (termasuk upload PDF)
>
> **Lokasi:** Halaman `/admin/investasi/regulasi`, setelah klik "Tambah Data"

![sct](sct21.png)

---

#### 3.2.6. Manajemen Statistik

**Rute:** `/admin/investasi/statistik`

Halaman ini digunakan untuk mengelola data statistik yang ditampilkan di halaman Beranda dan Profil Daerah.

1. **Tabel Data Statistik** — Menampilkan:
   - Nama statistik
   - Nilai
   - Satuan
   - Ikon
   - Urutan tampilan
   - Aksi (Edit / Hapus)

2. **Tambah Data Baru:**
   - Klik **"+ Tambah Data"**.
   - Form berisi field:
     - **Nama** — Nama item statistik (misal: "PDRB", "Jumlah Penduduk")
     - **Nilai** — Angka atau teks nilai
     - **Satuan** — Satuan pengukuran (misal: "Triliun Rp", "Jiwa")
     - **Ikon** — Dropdown pilihan ikon (trending-up, building, heart-pulse, map, palmtree, graduation-cap)
     - **Urutan** — Angka untuk menentukan posisi tampilan
   - Klik **"Simpan"**.

> 📸 **Screenshot 22:** Tabel data statistik admin
>
> **Lokasi:** Halaman `/admin/investasi/statistik`

![sct](sct22.png)

---

#### 3.2.7. Manajemen Kecamatan

**Rute:** `/admin/investasi/kecamatan`

Halaman ini digunakan untuk mengelola data kecamatan di Kota Balikpapan.

1. **Tabel Data Kecamatan** — Menampilkan:
   - Nama kecamatan
   - Latitude & Longitude
   - Populasi
   - Luas wilayah (km²)
   - Aksi (Edit / Hapus)

2. **Tambah Data Baru:**
   - Klik **"+ Tambah Data"**.
   - Form berisi field:
     - **Nama** — Nama kecamatan
     - **Latitude & Longitude** — Koordinat GPS titik pusat kecamatan
     - **Populasi** — Jumlah penduduk
     - **Luas Wilayah** — Dalam km²
   - Klik **"Simpan"**.

> 📸 **Screenshot 23:** Tabel data kecamatan admin
>
> **Lokasi:** Halaman `/admin/investasi/kecamatan`
![sct](sct23.png)
---

#### 3.2.8. Manajemen Pesan Kontak

**Rute:** `/admin/investasi/messages`

Halaman ini digunakan untuk mengelola pesan masuk dari formulir kontak publik.

1. **Statistik Pesan** — Di bagian atas, menampilkan:
   - Total pesan
   - Pesan belum dibaca (unread)
   - Pesan sudah dibaca (read)

2. **Filter dan Pencarian:**
   - Kolom pencarian untuk mencari berdasarkan nama, email, atau subjek
   - Filter berdasarkan status baca (Semua / Belum Dibaca / Sudah Dibaca)

3. **Daftar Pesan** — Setiap pesan menampilkan:
   - Ikon status (✉️ belum dibaca / 📧 sudah dibaca)
   - Nama pengirim
   - Email pengirim
   - Subjek pesan
   - Tanggal pengiriman
   - Aksi:
     - 👁️ **Lihat Detail** — Melihat isi pesan lengkap
     - 📧/✉️ **Tandai Dibaca/Belum Dibaca** — Mengubah status baca
     - 🗑️ **Hapus** — Menghapus pesan

4. **Detail Pesan** — Halaman terpisah yang menampilkan:
   - Informasi pengirim
   - Subjek
   - Isi pesan lengkap
   - Waktu pengiriman dan waktu dibaca

5. **Paginasi** — Navigasi halaman jika pesan lebih dari batas per halaman.

**Langkah penggunaan:**
1. Dari sidebar, klik menu **"Pesan Kontak"**.
2. Lihat statistik pesan di bagian atas.
3. Klik pesan yang belum dibaca untuk melihat detailnya.
4. Gunakan tombol aksi untuk menandai atau menghapus pesan.

> 📸 **Screenshot 24:** Daftar pesan kontak admin
>
> **Lokasi:** Halaman `/admin/investasi/messages`

![sct](sct24.png)

> 📸 **Screenshot 25:** Detail pesan kontak
>
> **Lokasi:** Halaman `/admin/investasi/messages/{id}` (klik salah satu pesan)
![sct](sct25.png)
---

#### 3.2.9. Manajemen Chatbot & Training Data

**Rute:** `/admin/investasi/chatbot/training`

Halaman ini digunakan untuk mengelola pengetahuan Chatbot AI, memantau performa, dan menguji respon.

1. **Tab Data Training** — Halaman utama yang menampilkan:

   **Panel Analitik (bagian atas):**
   - Total Percakapan
   - Penggunaan Training Data (jumlah & persentase)
   - Respons AI (jumlah & persentase)
   - Rata-rata Confidence
   - Kepuasan Pengguna (positif, negatif, rate)

   **Tabel Training Data:**
   - Kategori (dengan badge berwarna)
   - Pertanyaan
   - Jawaban
   - Keywords
   - Prioritas
   - Status (Aktif / Nonaktif)
   - Pembuat data
   - Tanggal dibuat
   - Aksi (Edit / Hapus)

   **Fitur Filter & Pencarian:**
   - Kolom pencarian berdasarkan pertanyaan atau jawaban
   - Filter berdasarkan kategori
   - Filter berdasarkan status aktif/nonaktif

2. **Tambah Training Data:**
   - Klik **"+ Tambah Data"** untuk menuju halaman pembuatan data training baru.
   - Form berisi:
     - **Kategori** — Kategori pembahasan (input atau pilih dari daftar)
     - **Pertanyaan** — Pertanyaan yang diharapkan dari pengguna
     - **Jawaban** — Jawaban yang akan diberikan oleh Chatbot
     - **Keywords** — Kata kunci terkait (bisa menambah beberapa, klik "+" untuk menambah)
     - **Prioritas** — Angka prioritas (semakin tinggi, semakin diutamakan)
     - **Status Aktif** — Toggle aktif/nonaktif
   - Tombol **"Test Jawaban"** — Menguji respon AI terhadap pertanyaan saat ini sebelum menyimpan
   - Klik **"Simpan"** untuk menyimpan.

3. **Tab Analitik** — Halaman khusus untuk:
   - Grafik performa chatbot
   - Riwayat percakapan
   - Statistik feedback pengguna

4. **Tab Percakapan (Conversations)** — Melihat log percakapan antara pengguna dan chatbot.

5. **Import Data** — Tombol untuk mengimpor data training secara massal.

6. **Test Chatbot** — Fitur untuk menguji respons chatbot langsung dari panel admin.

**Langkah penggunaan:**
1. Dari sidebar, klik menu **"Training Chatbot"**.
2. Lihat analitik performa chatbot di bagian atas.
3. Untuk menambah data training: klik **"+ Tambah Data"**, isi formulir, uji dengan **"Test Jawaban"**, lalu **"Simpan"**.
4. Untuk mengedit: klik ikon ✏️ pada data yang ingin diubah.
5. Untuk menghapus: klik ikon 🗑️.
6. Gunakan filter dan pencarian untuk mencari data training tertentu.
7. Cek tab Analitik untuk memantau performa chatbot.
8. Cek tab Percakapan untuk melihat riwayat interaksi pengguna.

> 📸 **Screenshot 26:** Halaman training chatbot (tabel data dan analitik)
>
> **Lokasi:** Halaman `/admin/investasi/chatbot/training`

![sct](sct26.png)

> 📸 **Screenshot 27:** Form tambah data training chatbot
>
> **Lokasi:** Halaman `/admin/investasi/chatbot/training/create`

![sct](sct27.png)
---

