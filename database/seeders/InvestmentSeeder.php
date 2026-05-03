<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class InvestmentSeeder extends Seeder
{
    public function run(): void
    {
        // Seed Kecamatan Balikpapan
        $kecamatans = [
            ['nama' => 'Balikpapan Selatan', 'latitude' => -1.2654, 'longitude' => 116.8291, 'populasi' => 127000, 'luas_km2' => 37.82],
            ['nama' => 'Balikpapan Tengah', 'latitude' => -1.2619, 'longitude' => 116.8327, 'populasi' => 78000, 'luas_km2' => 11.07],
            ['nama' => 'Balikpapan Utara', 'latitude' => -1.2167, 'longitude' => 116.8500, 'populasi' => 152000, 'luas_km2' => 132.16],
            ['nama' => 'Balikpapan Timur', 'latitude' => -1.2500, 'longitude' => 116.9167, 'populasi' => 95000, 'luas_km2' => 137.74],
            ['nama' => 'Balikpapan Barat', 'latitude' => -1.2833, 'longitude' => 116.7667, 'populasi' => 98000, 'luas_km2' => 179.52],
            ['nama' => 'Balikpapan Kota', 'latitude' => -1.2708, 'longitude' => 116.8311, 'populasi' => 65000, 'luas_km2' => 10.22],
        ];

        foreach ($kecamatans as $kec) {
            DB::table('kecamatans')->insert(array_merge($kec, [
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }

        // Seed Infrastruktur
        $infrastrukturs = [
            // Bandara
            ['nama' => 'Bandara Sultan Aji Muhammad Sulaiman Sepinggan', 'kategori' => 'bandara', 'sub_kategori' => 'Internasional', 'latitude' => -1.2683, 'longitude' => 116.8944, 'kecamatan_id' => 4, 'alamat' => 'Sepinggan, Balikpapan Selatan'],
            
            // Hotel Bintang
            ['nama' => 'Swiss-Belhotel Balikpapan', 'kategori' => 'hotel', 'sub_kategori' => 'Bintang 4', 'latitude' => -1.2658, 'longitude' => 116.8313, 'kecamatan_id' => 1, 'alamat' => 'Jl. Jend. Sudirman No.1'],
            ['nama' => 'Novotel Balikpapan', 'kategori' => 'hotel', 'sub_kategori' => 'Bintang 4', 'latitude' => -1.2622, 'longitude' => 116.8298, 'kecamatan_id' => 2, 'alamat' => 'Jl. Brigjen Ery Suparjan No.2'],
            ['nama' => 'Gran Senyiur Hotel', 'kategori' => 'hotel', 'sub_kategori' => 'Bintang 5', 'latitude' => -1.2611, 'longitude' => 116.8285, 'kecamatan_id' => 2, 'alamat' => 'Jl. Ars Muhammad No.7'],
            ['nama' => 'Hotel Blue Sky', 'kategori' => 'hotel', 'sub_kategori' => 'Bintang 3', 'latitude' => -1.2675, 'longitude' => 116.8301, 'kecamatan_id' => 1, 'alamat' => 'Jl. Letjen S. Parman No.1'],
            
            // Rumah Sakit
            ['nama' => 'RSUD Balikpapan', 'kategori' => 'rumah_sakit', 'sub_kategori' => 'Tipe B', 'latitude' => -1.2500, 'longitude' => 116.8410, 'kecamatan_id' => 3, 'alamat' => 'Jl. Syarifuddin Yoes'],
            ['nama' => 'RS Pertamina Balikpapan', 'kategori' => 'rumah_sakit', 'sub_kategori' => 'Tipe C', 'latitude' => -1.2730, 'longitude' => 116.8283, 'kecamatan_id' => 1, 'alamat' => 'Jl. Jend. A. Yani'],
            ['nama' => 'RS Siloam Balikpapan', 'kategori' => 'rumah_sakit', 'sub_kategori' => 'Tipe B', 'latitude' => -1.2645, 'longitude' => 116.8255, 'kecamatan_id' => 2, 'alamat' => 'Jl. MT Haryono'],
            
            // Pelabuhan
            ['nama' => 'Pelabuhan Semayang', 'kategori' => 'pelabuhan', 'sub_kategori' => 'Pelabuhan Utama', 'latitude' => -1.2781, 'longitude' => 116.8097, 'kecamatan_id' => 5, 'alamat' => 'Balikpapan Barat'],
            ['nama' => 'Pelabuhan Kariangau', 'kategori' => 'pelabuhan', 'sub_kategori' => 'Pelabuhan Industri', 'latitude' => -1.2214, 'longitude' => 116.7692, 'kecamatan_id' => 5, 'alamat' => 'Kariangau, Balikpapan Barat'],
            
            // Pendidikan
            ['nama' => 'Institut Teknologi Kalimantan', 'kategori' => 'pendidikan', 'sub_kategori' => 'Perguruan Tinggi', 'latitude' => -1.1544, 'longitude' => 116.8536, 'kecamatan_id' => 3, 'alamat' => 'Karang Joang'],
            ['nama' => 'Universitas Balikpapan', 'kategori' => 'pendidikan', 'sub_kategori' => 'Perguruan Tinggi', 'latitude' => -1.2425, 'longitude' => 116.8628, 'kecamatan_id' => 3, 'alamat' => 'Gunung Bahagia'],
            
            // Pariwisata
            ['nama' => 'Pantai Kemala', 'kategori' => 'pariwisata', 'sub_kategori' => 'Wisata Alam', 'latitude' => -1.2778, 'longitude' => 116.8181, 'kecamatan_id' => 5, 'alamat' => 'Balikpapan Barat'],
            ['nama' => 'Hutan Lindung Sungai Wain', 'kategori' => 'pariwisata', 'sub_kategori' => 'Wisata Alam', 'latitude' => -1.1500, 'longitude' => 116.8333, 'kecamatan_id' => 3, 'alamat' => 'Karang Joang'],
            ['nama' => 'Penangkaran Buaya', 'kategori' => 'pariwisata', 'sub_kategori' => 'Wisata Edukasi', 'latitude' => -1.2389, 'longitude' => 116.9028, 'kecamatan_id' => 4, 'alamat' => 'Teritip, Balikpapan Timur'],
        ];

        foreach ($infrastrukturs as $infra) {
            DB::table('infrastrukturs')->insert(array_merge($infra, [
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }

        // Seed Peluang Investasi
        $peluangs = [
            ['judul' => 'Kawasan Industri Kariangau (KIK)', 'sektor' => 'industri', 'deskripsi' => 'Kawasan industri terpadu dengan infrastruktur lengkap, dekat pelabuhan dan akses ke IKN.', 'nilai_investasi' => 500000000000, 'luas_lahan' => 2500, 'lokasi' => 'Kariangau, Balikpapan Barat', 'latitude' => -1.2200, 'longitude' => 116.7700, 'kecamatan_id' => 5, 'status' => 'tersedia'],
            ['judul' => 'Hotel & Convention Center IKN Gateway', 'sektor' => 'pariwisata', 'deskripsi' => 'Proyek hotel bintang 5 dengan convention center sebagai pintu gerbang IKN.', 'nilai_investasi' => 350000000000, 'luas_lahan' => 15, 'lokasi' => 'Balikpapan Selatan', 'latitude' => -1.2650, 'longitude' => 116.8900, 'kecamatan_id' => 1, 'status' => 'tersedia'],
            ['judul' => 'Pusat Perdagangan Modern', 'sektor' => 'perdagangan', 'deskripsi' => 'Mall dan pusat perbelanjaan modern dengan konsep green building.', 'nilai_investasi' => 200000000000, 'luas_lahan' => 8, 'lokasi' => 'Balikpapan Tengah', 'latitude' => -1.2600, 'longitude' => 116.8350, 'kecamatan_id' => 2, 'status' => 'proses'],
            ['judul' => 'Eco-Tourism Resort Sungai Wain', 'sektor' => 'pariwisata', 'deskripsi' => 'Resort berbasis eco-tourism dengan akses ke Hutan Lindung Sungai Wain.', 'nilai_investasi' => 150000000000, 'luas_lahan' => 25, 'lokasi' => 'Karang Joang, Balikpapan Utara', 'latitude' => -1.1600, 'longitude' => 116.8400, 'kecamatan_id' => 3, 'status' => 'tersedia'],
            ['judul' => 'Tech Park Sepinggan', 'sektor' => 'jasa', 'deskripsi' => 'Kawasan teknologi dan startup hub dekat bandara internasional.', 'nilai_investasi' => 100000000000, 'luas_lahan' => 10, 'lokasi' => 'Sepinggan, Balikpapan Selatan', 'latitude' => -1.2700, 'longitude' => 116.8850, 'kecamatan_id' => 1, 'status' => 'tersedia'],
        ];

        foreach ($peluangs as $peluang) {
            DB::table('peluang_investasis')->insert(array_merge($peluang, [
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }

        // Seed Regulasi
        $regulasis = [
            ['nomor' => 'Perda No. 1 Tahun 2023', 'judul' => 'Rencana Tata Ruang Wilayah Kota Balikpapan', 'jenis' => 'perda', 'ringkasan' => 'Mengatur perencanaan tata ruang wilayah Kota Balikpapan untuk mendukung pembangunan berkelanjutan.'],
            ['nomor' => 'Perda No. 5 Tahun 2022', 'judul' => 'Pemberian Insentif dan Kemudahan Penanaman Modal', 'jenis' => 'perda', 'ringkasan' => 'Memberikan insentif pajak dan kemudahan perizinan bagi investor di sektor prioritas.'],
            ['nomor' => 'Perwali No. 12 Tahun 2023', 'judul' => 'Perizinan Berusaha Berbasis Risiko', 'jenis' => 'perwali', 'ringkasan' => 'Mengatur mekanisme perizinan usaha berdasarkan tingkat risiko kegiatan.'],
            ['nomor' => 'Perwali No. 8 Tahun 2022', 'judul' => 'Standar Pelayanan Minimum Investasi', 'jenis' => 'perwali', 'ringkasan' => 'Menetapkan standar waktu dan prosedur pelayanan investasi di DPMPTSP.'],
        ];

        foreach ($regulasis as $reg) {
            DB::table('regulasis')->insert(array_merge($reg, [
                'tanggal_ditetapkan' => now()->subMonths(rand(1, 24)),
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }

        // Seed Statistik
        $statistiks = [
            ['nama' => 'Total Investasi Masuk', 'nilai' => '15.2', 'satuan' => 'Triliun Rupiah', 'ikon' => 'trending-up', 'urutan' => 1],
            ['nama' => 'Jumlah Hotel', 'nilai' => '127', 'satuan' => 'Unit', 'ikon' => 'building', 'urutan' => 2],
            ['nama' => 'Jumlah Rumah Sakit', 'nilai' => '23', 'satuan' => 'Unit', 'ikon' => 'heart-pulse', 'urutan' => 3],
            ['nama' => 'Lahan Tersedia', 'nilai' => '2,850', 'satuan' => 'Hektar', 'ikon' => 'map', 'urutan' => 4],
            ['nama' => 'Destinasi Wisata', 'nilai' => '45', 'satuan' => 'Lokasi', 'ikon' => 'palmtree', 'urutan' => 5],
            ['nama' => 'Institusi Pendidikan', 'nilai' => '312', 'satuan' => 'Unit', 'ikon' => 'graduation-cap', 'urutan' => 6],
        ];

        foreach ($statistiks as $stat) {
            DB::table('statistiks')->insert(array_merge($stat, [
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }
    }
}
