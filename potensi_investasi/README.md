# Portal Potensi Investasi Balikpapan

Portal informasi potensi investasi untuk Kota Balikpapan yang menyediakan data infrastruktur, peluang investasi, regulasi, dan statistik daerah dengan fitur peta interaktif dan chatbot AI.

## Deskripsi

Aplikasi web berbasis Laravel dan React yang dirancang untuk memberikan informasi lengkap tentang potensi investasi di Kota Balikpapan. Sistem ini dilengkapi dengan panel administrasi untuk mengelola data, peta interaktif untuk visualisasi lokasi, dan chatbot AI untuk membantu calon investor mendapatkan informasi.

## Fitur Utama

### Portal Publik

1. Beranda
   - Informasi umum tentang potensi investasi Balikpapan
   - Statistik utama dan data terkini

2. Peta Interaktif
   - Visualisasi lokasi infrastruktur dan peluang investasi
   - Marker clustering untuk performa optimal
   - Filter berdasarkan kategori
   - Informasi detail untuk setiap lokasi

3. Infrastruktur
   - Daftar infrastruktur yang tersedia
   - Detail spesifikasi dan lokasi
   - Galeri foto infrastruktur

4. Peluang Investasi
   - Katalog peluang investasi yang tersedia
   - Detail sektor, estimasi investasi, dan ROI
   - Halaman detail untuk setiap peluang
   - Informasi kontak dan persyaratan

5. Regulasi
   - Daftar peraturan dan kebijakan terkait investasi
   - Dokumen regulasi yang dapat diunduh
   - Kategorisasi berdasarkan jenis regulasi

6. Profil Daerah
   - Statistik demografis dan ekonomi
   - Data per kecamatan
   - Visualisasi data dengan grafik

7. Kalkulator Investasi
   - Perhitungan estimasi ROI
   - Analisis kelayakan investasi
   - Proyeksi keuntungan

8. Kontak
   - Form kontak untuk calon investor
   - Informasi kontak instansi terkait
   - Sistem pesan yang tersimpan di database

9. Chatbot AI
   - Asisten virtual berbasis Gemini AI
   - Menjawab pertanyaan tentang investasi di Balikpapan
   - Sistem feedback untuk peningkatan kualitas
   - Riwayat percakapan
   - Training data yang dapat dikustomisasi

### Panel Administrasi

1. Dashboard
   - Ringkasan statistik sistem
   - Jumlah data per kategori
   - Pesan yang belum dibaca

2. Manajemen Infrastruktur
   - CRUD infrastruktur
   - Upload gambar infrastruktur
   - Pengaturan koordinat lokasi

3. Manajemen Peluang Investasi
   - CRUD peluang investasi
   - Upload gambar dan dokumen
   - Pengaturan detail investasi

4. Manajemen Regulasi
   - CRUD regulasi
   - Upload dokumen regulasi
   - Kategorisasi regulasi

5. Manajemen Statistik
   - CRUD data statistik
   - Pengaturan kategori dan nilai
   - Data per kecamatan

6. Manajemen Kecamatan
   - CRUD data kecamatan
   - Pengaturan koordinat
   - Informasi demografis

7. Manajemen Pesan Kontak
   - Lihat pesan dari calon investor
   - Tandai sebagai dibaca/belum dibaca
   - Hapus pesan

8. Manajemen Chatbot
   - Training data chatbot
   - Analytics percakapan
   - Riwayat feedback
   - Import/export training data
   - Test chatbot

### Fitur Keamanan

1. Autentikasi
   - Login/Register
   - Email verification
   - Password reset

2. Two-Factor Authentication (2FA)
   - Setup 2FA dengan authenticator app
   - Recovery codes
   - Manajemen 2FA

3. Manajemen Profil
   - Update informasi profil
   - Ubah password
   - Hapus akun

## Teknologi yang Digunakan

### Backend

- PHP 8.2+
- Laravel 12.x
- Laravel Fortify (Authentication)
- Laravel Inertia (SSR)
- MySQL Database

### Frontend

- React 19.x
- TypeScript 5.x
- Inertia.js 2.x
- TailwindCSS 4.x
- Vite 7.x

### UI Components

- Radix UI (Headless components)
- Lucide React (Icons)
- Framer Motion (Animations)
- SweetAlert2 (Alerts)
- Recharts (Charts)

### Mapping

- Leaflet 1.9.x
- React Leaflet 5.x
- Leaflet MarkerCluster

### AI Integration

- Google Gemini API (Chatbot)


## Persyaratan Sistem

### Software yang Diperlukan

1. PHP >= 8.2
   - Extensions: PDO, MySQL, Mbstring, OpenSSL, Tokenizer, XML, Ctype, JSON, BCMath, Fileinfo

2. Composer >= 2.0

3. Node.js >= 18.x

4. NPM >= 9.x atau Yarn

5. Database
   - MySQL >= 8.0

### Optional

- Git (untuk version control)
- Redis (untuk caching dan queue, optional)

## Instalasi

### 1. Clone Repository

```bash
git clone <repository-url>
cd potensi_investasi
```

### 2. Install Dependencies

Install PHP dependencies:

```bash
composer install
```

Install Node.js dependencies:

```bash
npm install
```

### 3. Konfigurasi Environment

Copy file environment:

```bash
cp .env.example .env
```

Generate application key:


### 4. Konfigurasi Database

Secara default, aplikasi menggunakan MySQL. File database akan dibuat otomatis di `database/database.mysql`.

Jika ingin menggunakan MySQL atau PostgreSQL, edit file `.env`:
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nama_database
DB_USERNAME=username
DB_PASSWORD=password


### 5. Konfigurasi Gemini AI (Optional)

Untuk mengaktifkan chatbot AI, tambahkan API key Gemini di file `.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Dapatkan API key dari: https://makersuite.google.com/app/apikey

### 6. Konfigurasi Storage

Buat symbolic link untuk storage:

```bash
php artisan storage:link
```

### 7. Migrasi Database

Jalankan migrasi untuk membuat tabel database:

```bash
php artisan migrate
```

Jika ingin mengisi data dummy (optional):

```bash
php artisan db:seed
```

### 8. Build Assets

Development mode:

```bash
npm run dev
```

Production build:

```bash
npm run build
```

## Menjalankan Aplikasi

### Development Mode

Cara termudah menggunakan composer script yang menjalankan server, queue, dan vite secara bersamaan:

```bash
composer run dev
```

Atau jalankan secara manual di terminal terpisah:

Terminal 1 - Laravel Server:
```bash
php artisan serve
```

Terminal 2 - Queue Worker:
```bash
php artisan queue:listen
```

Terminal 3 - Vite Dev Server:
```bash
npm run dev
```

Aplikasi akan berjalan di: http://localhost:8000

### Production Mode

1. Build assets:
```bash
npm run build
```

2. Optimize Laravel:
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

3. Setup web server (Nginx/Apache) untuk melayani aplikasi

4. Setup queue worker dengan supervisor atau systemd

## Struktur Direktori

```
potensi_investasi/
├── app/
│   ├── Http/
│   │   ├── Controllers/        # Controllers
│   │   └── Middleware/         # Middleware
│   ├── Models/                 # Eloquent models
│   └── Services/               # Business logic services
├── config/                     # Configuration files
├── database/
│   ├── migrations/             # Database migrations
│   └── seeders/                # Database seeders
├── public/                     # Public assets
├── resources/
│   ├── css/                    # CSS files
│   └── js/
│       ├── components/         # React components
│       ├── layouts/            # Layout components
│       ├── pages/              # Page components
│       └── types/              # TypeScript types
├── routes/
│   ├── web.php                 # Web routes
│   └── settings.php            # Settings routes
├── storage/
│   ├── app/
│   │   ├── public/             # Public storage
│   │   └── system-prompt.txt   # Chatbot system prompt
│   └── logs/                   # Application logs
└── tests/                      # Tests
```

## Konfigurasi Tambahan

### Email Configuration

Edit file `.env` untuk konfigurasi email:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
MAIL_FROM_ADDRESS="noreply@example.com"
MAIL_FROM_NAME="${APP_NAME}"
```

### Queue Configuration

Untuk production, gunakan Redis atau database queue:

```env
QUEUE_CONNECTION=redis
```

Install Redis:

```bash
composer require predis/predis
```

### Cache Configuration

Untuk production, gunakan Redis cache:

```env
CACHE_STORE=redis
```

### Chatbot System Prompt

Edit file `storage/app/system-prompt.txt` untuk mengkustomisasi perilaku chatbot AI.

## Penggunaan

### Akses Portal Publik

Buka browser dan akses: http://localhost:8000

Portal publik dapat diakses tanpa login.

### Akses Panel Admin

1. Register akun baru di: http://localhost:8000/register

2. Verifikasi email (jika email verification diaktifkan)

3. Login di: http://localhost:8000/login

4. Akses admin panel di: http://localhost:8000/admin/investasi

### Mengelola Data

Semua data dapat dikelola melalui panel admin:

1. Infrastruktur: /admin/investasi/infrastruktur
2. Peluang Investasi: /admin/investasi/peluang
3. Regulasi: /admin/investasi/regulasi
4. Statistik: /admin/investasi/statistik
5. Kecamatan: /admin/investasi/kecamatan
6. Pesan Kontak: /admin/investasi/messages
7. Chatbot Training: /admin/investasi/chatbot/training

### Menggunakan Chatbot

1. Klik icon chatbot di pojok kanan bawah
2. Ketik pertanyaan tentang investasi di Balikpapan
3. Chatbot akan menjawab berdasarkan training data dan Gemini AI
4. Berikan feedback (thumbs up/down) untuk meningkatkan kualitas

### Mengelola Training Data Chatbot

1. Akses: /admin/investasi/chatbot/training
2. Tambah pertanyaan dan jawaban baru
3. Edit atau hapus data yang ada
4. Lihat analytics untuk melihat performa chatbot
5. Test chatbot langsung dari panel admin

## Testing

Jalankan tests:

```bash
php artisan test
```

Jalankan linting:

```bash
# PHP
composer run lint

# TypeScript/JavaScript
npm run lint
```

Format code:

```bash
# TypeScript/JavaScript
npm run format
```

## Troubleshooting

### Error: "No application encryption key has been specified"

```bash
php artisan key:generate
```

### Error: "SQLSTATE[HY000]: General error: 1 no such table"

```bash
php artisan migrate:fresh
```

### Error: "npm ERR! code ELIFECYCLE"

```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Class 'PDO' not found"

Install PHP PDO extension:

```bash
# Ubuntu/Debian
sudo apt-get install php8.2-sqlite3

# Windows
Enable extension=pdo_sqlite in php.ini
```

### Chatbot tidak merespon

1. Pastikan GEMINI_API_KEY sudah diset di `.env`
2. Pastikan queue worker berjalan
3. Cek logs di `storage/logs/laravel.log`

### Upload gambar gagal

1. Pastikan symbolic link sudah dibuat: `php artisan storage:link`
2. Pastikan folder `storage/app/public` memiliki permission yang benar
3. Cek `upload_max_filesize` dan `post_max_size` di `php.ini`

## Deployment

### Persiapan Production

1. Set environment ke production:
```env
APP_ENV=production
APP_DEBUG=false
```

2. Optimize aplikasi:
```bash
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
npm run build
```

3. Setup queue worker dengan supervisor

4. Setup cron job untuk scheduler:
```bash
* * * * * cd /path-to-your-project && php artisan schedule:run >> /dev/null 2>&1
```

### Web Server Configuration

#### Nginx

```nginx
server {
    listen 80;
    server_name example.com;
    root /path-to-your-project/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

#### Apache

Pastikan mod_rewrite sudah diaktifkan. File `.htaccess` sudah disediakan di folder `public/`.

## Kontribusi

Jika ingin berkontribusi pada proyek ini:

1. Fork repository
2. Buat branch fitur baru: `git checkout -b fitur-baru`
3. Commit perubahan: `git commit -am 'Menambahkan fitur baru'`
4. Push ke branch: `git push origin fitur-baru`
5. Buat Pull Request

## Kontak

Untuk pertanyaan atau dukungan, silakan hubungi tim pengembang.

## Changelog

### Version 1.0.0

- Rilis v2.0.0
- Portal investasi publik
- Panel administrasi
- Peta interaktif
- Chatbot AI dengan Gemini
- Sistem kontak
- Manajemen data investasi
