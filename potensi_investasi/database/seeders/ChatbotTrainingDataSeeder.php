<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\ChatbotTrainingData;

class ChatbotTrainingDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $trainingData = [
            // Kategori: Investasi
            [
                'category' => 'investasi',
                'question' => 'Apa saja peluang investasi di Balikpapan?',
                'answer' => 'Balikpapan menawarkan berbagai peluang investasi menarik:

1. **Pariwisata** - Resort, hotel, wisata bahari dan alam
2. **Industri** - Kawasan Industri Kariangau, manufaktur, industri hilir migas
3. **Perdagangan** - Pusat perbelanjaan modern, hotel, restoran, logistik
4. **Properti** - Perumahan, apartemen, perkantoran, kawasan mixed-use
5. **Infrastruktur** - Jalan, utilitas, transportasi publik
6. **Jasa** - Teknologi informasi, konsultan bisnis, pendidikan, kesehatan

Beberapa proyek prioritas:
- Kawasan Industri Kariangau (Rp 500M)
- Hotel & Convention Center IKN Gateway (Rp 350M)
- Pusat Perdagangan Modern (Rp 200M)

Untuk informasi detail, hubungi DPMPTSP di 0542-8512311.',
                'keywords' => ['peluang', 'investasi', 'bisnis', 'usaha', 'modal', 'sektor'],
                'priority' => 10
            ],
            [
                'category' => 'investasi',
                'question' => 'Mengapa harus investasi di Balikpapan?',
                'answer' => 'Balikpapan adalah pilihan investasi strategis karena:

**Lokasi Strategis:**
- Gerbang menuju IKN (Ibu Kota Nusantara)
- Pelabuhan internasional aktif
- Bandara internasional Sultan Aji Muhammad Sulaiman Sepinggan
- Akses mudah ke Indonesia Timur

**Infrastruktur Lengkap:**
- Jalan tol Trans Kalimantan
- Pelabuhan Semayang dan Kariangau
- Jaringan listrik dan air bersih memadai
- Telekomunikasi modern (4G/5G)

**Iklim Investasi Kondusif:**
- Perizinan online melalui OSS
- Dukungan pemerintah daerah
- Insentif fiskal dan non-fiskal
- Stabilitas keamanan

**Potensi Ekonomi:**
- Populasi ~700.000 jiwa dengan daya beli tinggi
- Dekat dengan sumber daya alam
- Hub logistik regional

Hubungi DPMPTSP di 0542-8512311 untuk konsultasi lebih lanjut.',
                'keywords' => ['mengapa', 'keunggulan', 'alasan', 'strategis', 'lokasi'],
                'priority' => 9
            ],
            
            // Kategori: Regulasi & Perizinan
            [
                'category' => 'regulasi',
                'question' => 'Bagaimana cara mengurus izin investasi di Balikpapan?',
                'answer' => 'Proses perizinan investasi di Balikpapan menggunakan sistem terintegrasi:

**1. OSS (Online Single Submission)**
- Website: https://oss.go.id
- Perizinan terintegrasi secara online
- Proses lebih cepat dan transparan

**2. SPONTAN Balikpapan**
- Portal perizinan lokal Kota Balikpapan
- Untuk izin yang tidak tercakup OSS
- Terintegrasi dengan sistem nasional

**Jenis Izin yang Diperlukan:**
- NIB (Nomor Induk Berusaha)
- Izin Lokasi
- IMB/PBG (Izin Mendirikan Bangunan/Persetujuan Bangunan Gedung)
- Izin Lingkungan (AMDAL/UKL-UPL)
- Izin Operasional sesuai bidang usaha

**Insentif yang Tersedia:**
- Pembebasan/keringanan pajak daerah
- Kemudahan perizinan
- Bantuan promosi dan fasilitasi lahan

**Bantuan DPMPTSP:**
- Konsultasi gratis
- Pendampingan perizinan
- Fasilitasi pertemuan dengan stakeholder

Hubungi: 0542-8512311 atau email: dpmpt@balikpapan.go.id',
                'keywords' => ['izin', 'perizinan', 'oss', 'prosedur', 'cara', 'mengurus'],
                'priority' => 10
            ],
            [
                'category' => 'regulasi',
                'question' => 'Apa saja insentif investasi di Balikpapan?',
                'answer' => 'Pemerintah Kota Balikpapan memberikan berbagai insentif untuk investor:

**Insentif Fiskal:**
- Pembebasan/keringanan Pajak Bumi dan Bangunan (PBB)
- Keringanan pajak daerah lainnya
- Insentif pajak untuk industri prioritas

**Insentif Non-Fiskal:**
- Kemudahan dan percepatan perizinan
- Bantuan promosi investasi
- Fasilitasi lahan dan lokasi investasi
- Pelatihan tenaga kerja lokal
- Pendampingan dalam proses investasi

**Fasilitas Khusus:**
- Akses prioritas ke infrastruktur
- Dukungan dalam perizinan lingkungan
- Fasilitasi pertemuan dengan stakeholder
- Site visit dan survey lokasi gratis

**Syarat dan Ketentuan:**
- Sesuai dengan RTRW Kota Balikpapan
- Memenuhi kriteria investasi minimum
- Menyerap tenaga kerja lokal
- Ramah lingkungan

Untuk informasi detail dan pengajuan insentif, hubungi DPMPTSP di 0542-8512311.',
                'keywords' => ['insentif', 'keringanan', 'pajak', 'fasilitas', 'kemudahan'],
                'priority' => 8
            ],
            
            // Kategori: Infrastruktur
            [
                'category' => 'infrastruktur',
                'question' => 'Bagaimana kondisi infrastruktur di Balikpapan?',
                'answer' => 'Balikpapan memiliki infrastruktur yang sangat mendukung investasi:

**Transportasi:**
- Bandara Internasional Sultan Aji Muhammad Sulaiman Sepinggan
- Pelabuhan Semayang (penumpang) dan Kariangau (kargo)
- Jalan Tol Trans Kalimantan
- Terminal Batu Ampar
- Akses mudah ke berbagai wilayah

**Utilitas:**
- Listrik: PLN dengan kapasitas memadai dan stabil
- Air Bersih: PDAM Tirta Manggar dengan coverage luas
- Gas: Jaringan gas kota tersedia
- Telekomunikasi: Coverage 4G/5G lengkap

**Fasilitas Pendukung:**
- 127+ hotel (bintang 1-5)
- 23 fasilitas kesehatan modern
- 312+ institusi pendidikan
- Semua bank nasional dan internasional
- 15+ mall dan plaza

**Kawasan Industri:**
- Kawasan Industri Kariangau (KIK) - 2.500 Ha
- Kawasan Industri Margasari
- Kawasan Industri Karang Joang

**Konektivitas Digital:**
- Fiber optic coverage tinggi
- Data center tersedia
- Smart city infrastructure

Infrastruktur terus dikembangkan untuk mendukung pertumbuhan investasi.',
                'keywords' => ['infrastruktur', 'fasilitas', 'transportasi', 'listrik', 'air', 'jalan'],
                'priority' => 8
            ],
            
            // Kategori: Lokasi & Kawasan
            [
                'category' => 'lokasi',
                'question' => 'Dimana lokasi terbaik untuk investasi di Balikpapan?',
                'answer' => 'Beberapa lokasi strategis untuk investasi di Balikpapan:

**Kawasan Industri:**
- **Kariangau (Balikpapan Barat)**: Kawasan industri terbesar, akses pelabuhan
- **Margasari**: Kawasan industri menengah, dekat pusat kota
- **Karang Joang**: Kawasan industri kecil-menengah

**Kawasan Komersial:**
- **Balikpapan Tengah**: Pusat bisnis dan perdagangan utama
- **Sepinggan**: Dekat bandara, cocok untuk hotel dan jasa
- **Klandasan Ilir**: Kawasan berkembang, mixed-use

**Kawasan Pariwisata:**
- **Balikpapan Selatan**: Pantai, resort, wisata bahari
- **Balikpapan Timur**: Wisata alam, mangrove
- **Kemala**: Kawasan waterfront, rekreasi

**Kawasan Properti:**
- **Balikpapan Utara**: Perumahan premium, apartemen
- **Balikpapan Tengah**: Perkantoran, mixed-use
- **Sepinggan**: Dekat bandara, hotel bisnis

**Pertimbangan Pemilihan Lokasi:**
- Akses transportasi
- Ketersediaan utilitas
- Zonasi sesuai RTRW
- Target market
- Rencana pengembangan kota

Konsultasi gratis pemilihan lokasi: DPMPTSP 0542-8512311',
                'keywords' => ['lokasi', 'kawasan', 'tempat', 'daerah', 'wilayah', 'dimana'],
                'priority' => 9
            ],
            
            // Kategori: Kontak & Layanan
            [
                'category' => 'kontak',
                'question' => 'Bagaimana cara menghubungi DPMPTSP Balikpapan?',
                'answer' => 'Anda dapat menghubungi DPMPTSP Kota Balikpapan melalui:

**Kontak Utama:**
- Telepon: 0542-8512311
- Email: dpmpt@balikpapan.go.id
- Website: https://balikpapan.go.id

**Alamat Kantor:**
DPMPTSP Kota Balikpapan
[Alamat lengkap akan diupdate]

**Jam Operasional:**
- Senin - Jumat: 08:00 - 16:00 WIB
- Sabtu - Minggu: Tutup
- Hari libur nasional: Tutup

**Media Sosial:**
- Facebook: DPMPTSP Balikpapan
- Instagram: @dpmptsp_balikpapan
- Twitter: @dpmptsp_bpn

**Layanan yang Tersedia:**
- Konsultasi investasi (GRATIS)
- Pendampingan perizinan
- Informasi peluang investasi
- Fasilitasi pertemuan dengan stakeholder
- Site visit dan survey lokasi
- Bantuan promosi investasi

**Layanan Online:**
- Portal OSS: https://oss.go.id
- SPONTAN Balikpapan (perizinan lokal)
- Konsultasi via WhatsApp Business

Kami siap membantu mewujudkan investasi Anda di Balikpapan!',
                'keywords' => ['kontak', 'hubungi', 'telepon', 'email', 'alamat', 'dpmptsp'],
                'priority' => 10
            ],
            
            // Kategori: Prosedur
            [
                'category' => 'prosedur',
                'question' => 'Berapa lama proses perizinan investasi?',
                'answer' => 'Waktu proses perizinan investasi di Balikpapan bervariasi tergantung jenis dan kompleksitas:

**NIB (Nomor Induk Berusaha):**
- Waktu: 1-3 hari kerja
- Melalui OSS online
- Syarat: Data perusahaan lengkap

**Izin Lokasi:**
- Waktu: 7-14 hari kerja
- Tergantung luas dan lokasi
- Survey lapangan diperlukan

**IMB/PBG:**
- Bangunan sederhana: 7-14 hari kerja
- Bangunan kompleks: 14-30 hari kerja
- Tergantung luas dan tingkat kompleksitas

**Izin Lingkungan:**
- UKL-UPL: 14-21 hari kerja
- AMDAL: 60-120 hari kerja
- Tergantung dampak lingkungan

**Izin Operasional:**
- Waktu: 7-21 hari kerja
- Tergantung jenis usaha
- Setelah semua persyaratan terpenuhi

**Tips Mempercepat Proses:**
- Lengkapi semua dokumen persyaratan
- Gunakan layanan OSS online
- Konsultasi dengan DPMPTSP
- Manfaatkan layanan pendampingan

**Komitmen Pelayanan:**
- Transparansi waktu dan biaya
- Pelayanan satu pintu
- Monitoring progress online

Hubungi DPMPTSP 0542-8512311 untuk pendampingan proses perizinan.',
                'keywords' => ['berapa lama', 'waktu', 'proses', 'durasi', 'lama'],
                'priority' => 9
            ],
            
            // Kategori: Umum
            [
                'category' => 'umum',
                'question' => 'Apa itu DPMPTSP?',
                'answer' => 'DPMPTSP adalah Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu Kota Balikpapan.

**Fungsi Utama:**
- Mengelola penanaman modal dan investasi
- Memberikan pelayanan perizinan terpadu
- Memfasilitasi investor dan pelaku usaha
- Mengembangkan iklim investasi yang kondusif

**Visi:**
Terwujudnya pelayanan investasi dan perizinan yang prima untuk mendukung pertumbuhan ekonomi Kota Balikpapan.

**Misi:**
- Memberikan pelayanan investasi yang cepat, mudah, dan transparan
- Menciptakan iklim investasi yang kondusif
- Meningkatkan kualitas pelayanan publik
- Mendorong pertumbuhan ekonomi daerah

**Tugas Pokok:**
- Perumusan kebijakan penanaman modal
- Pelaksanaan pelayanan perizinan terpadu
- Promosi dan fasilitasi investasi
- Koordinasi dengan instansi terkait
- Monitoring dan evaluasi investasi

**Komitmen Pelayanan:**
- Pelayanan satu pintu (one stop service)
- Transparansi dan akuntabilitas
- Profesionalisme dan integritas
- Inovasi dalam pelayanan

Hubungi kami di 0542-8512311 untuk semua kebutuhan investasi Anda.',
                'keywords' => ['dpmptsp', 'apa itu', 'pengertian', 'fungsi', 'tugas'],
                'priority' => 7
            ]
        ];

        foreach ($trainingData as $data) {
            ChatbotTrainingData::create([
                'category' => $data['category'],
                'question' => $data['question'],
                'answer' => $data['answer'],
                'keywords' => $data['keywords'],
                'priority' => $data['priority'],
                'is_active' => true,
                'created_by' => 1, // Assuming admin user ID is 1
                'updated_by' => 1
            ]);
        }
    }
}
