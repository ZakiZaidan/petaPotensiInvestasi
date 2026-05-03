<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class HospitalSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $kecamatanMap = [
            'Balikpapan Utara' => 1,
            'Balikpapan Kota' => 2,
            'Balikpapan Tengah' => 3,
            'Balikpapan Barat' => 4,
            'Balikpapan Selatan' => 5,
            'Balikpapan Timur' => 6,
        ];

        $hospitals = [
            [
                'nama' => 'Rumah Sakit Umum Daerah Dr. Kanujoso Djatiwibowo',
                'alamat' => 'Jalan MT. Haryono No.656, Batu Ampar',
                'kelurahan' => 'Graha Indah',
                'kecamatan' => 'Balikpapan Utara',
                'tipe' => 'RSUD',
                'kelas' => 'A',
                'tempat_tidur' => 61,
                'tenaga_medis' => 1554,
                'tenaga_non_medis' => 492,
                'latitude' => -1.224642,
                'longitude' => 116.868382,
            ],
            [
                'nama' => 'Rumah Sakit Pertamina Balikpapan (RSPB)',
                'alamat' => 'Jalan Jend. Sudirman No.1, Prapatan',
                'kelurahan' => 'Prapatan',
                'kecamatan' => 'Balikpapan Kota',
                'tipe' => 'RSU',
                'kelas' => 'C',
                'tempat_tidur' => 49,
                'tenaga_medis' => 1215,
                'tenaga_non_medis' => 187,
                'latitude' => -1.279232,
                'longitude' => 116.817325,
            ],
            [
                'nama' => 'Rumah Sakit Dr. R. Hardjanto',
                'alamat' => 'Jalan Tanjung Pura No.1, Klandasan Ulu',
                'kelurahan' => 'Klandasan Ulu',
                'kecamatan' => 'Balikpapan Kota',
                'tipe' => 'RSU',
                'kelas' => 'C',
                'tempat_tidur' => 62,
                'tenaga_medis' => 379,
                'tenaga_non_medis' => 252,
                'latitude' => -1.273692,
                'longitude' => 116.828922,
            ],
            [
                'nama' => 'Rumah Sakit Restu Ibu Balikpapan',
                'alamat' => 'Jalan Ahmad Yani No.12, Gunung Sari Ilir',
                'kelurahan' => 'Gunung Sari Ilir',
                'kecamatan' => 'Balikpapan Tengah',
                'tipe' => 'RSU',
                'kelas' => 'C',
                'tempat_tidur' => 76,
                'tenaga_medis' => 486,
                'tenaga_non_medis' => 238,
                'latitude' => -1.272456,
                'longitude' => 116.837356,
            ],
            [
                'nama' => 'Rumah Sakit Bersalin Sayang Ibu',
                'alamat' => 'Jalan Letjen Suprapto No.33, Baru Ilir',
                'kelurahan' => 'Baru Ilir',
                'kecamatan' => 'Balikpapan Barat',
                'tipe' => 'RSIA',
                'kelas' => 'C',
                'tempat_tidur' => 10,
                'tenaga_medis' => 143,
                'tenaga_non_medis' => 118,
                'latitude' => -1.234187,
                'longitude' => 116.821318,
            ],
            [
                'nama' => 'Rumah Sakit Bhayangkara Balikpapan',
                'alamat' => 'Jalan Jend. Sudirman No.14, Klandasan Ilir',
                'kelurahan' => 'Prapatan',
                'kecamatan' => 'Balikpapan Kota',
                'tipe' => 'RSU',
                'kelas' => 'C',
                'tempat_tidur' => 47,
                'tenaga_medis' => 257,
                'tenaga_non_medis' => 492,
                'latitude' => -1.279383,
                'longitude' => 116.819543,
            ],
            [
                'nama' => 'Rumah Sakit Medika Utama Permata',
                'alamat' => 'Jalan Imam Bonjol No.1, Klandasan Ulu',
                'kelurahan' => 'Klandasan Ulu',
                'kecamatan' => 'Balikpapan Kota',
                'tipe' => 'RSIA',
                'kelas' => 'C',
                'tempat_tidur' => 20,
                'tenaga_medis' => 128,
                'tenaga_non_medis' => 166,
                'latitude' => -1.27247,
                'longitude' => 116.831282,
            ],
            [
                'nama' => 'Rumah Sakit Siloam Hospitals Balikpapan',
                'alamat' => 'Jalan MT. Haryono No.23, Damai',
                'kelurahan' => 'Sungai Nangka',
                'kecamatan' => 'Balikpapan Selatan',
                'tipe' => 'RSU',
                'kelas' => 'B',
                'tempat_tidur' => 85,
                'tenaga_medis' => 396,
                'tenaga_non_medis' => 506,
                'latitude' => -1.25224,
                'longitude' => 116.87031,
            ],
            [
                'nama' => 'Rumah Sakit Balikpapan Baru',
                'alamat' => 'Jalan MT. Haryono No.7, Damai',
                'kelurahan' => 'Damai Baru',
                'kecamatan' => 'Balikpapan Selatan',
                'tipe' => 'RSU',
                'kelas' => 'D',
                'tempat_tidur' => 29,
                'tenaga_medis' => 240,
                'tenaga_non_medis' => 86,
                'latitude' => -1.23852,
                'longitude' => 116.872749,
            ],
            [
                'nama' => 'Rumah Sakit Tingkat IV Lanud Balikpapan',
                'alamat' => 'Jalan Mulawarman No.31, Sepinggan',
                'kelurahan' => 'Sepinggan Raya',
                'kecamatan' => 'Balikpapan Selatan',
                'tipe' => 'RSU',
                'kelas' => 'D',
                'tempat_tidur' => 17,
                'tenaga_medis' => 31,
                'tenaga_non_medis' => 0,
                'latitude' => -1.260612,
                'longitude' => 116.915098,
            ],
            [
                'nama' => 'Rumah Sakit Umum Daerah Beriman Balikpapan',
                'alamat' => 'Jalan Mayjend Sutoyo No.30, Gunung Sari Ulu',
                'kelurahan' => 'Gunung Sari Ulu',
                'kecamatan' => 'Balikpapan Tengah',
                'tipe' => 'RSUD',
                'kelas' => 'C',
                'tempat_tidur' => 35,
                'tenaga_medis' => 416,
                'tenaga_non_medis' => 310,
                'latitude' => -1.263898,
                'longitude' => 116.847605,
            ],
            [
                'nama' => 'Rumah Sakit Mata SMEC Balikpapan',
                'alamat' => 'Jalan Ruko Sentra Eropa No.16, Damai',
                'kelurahan' => 'Damai Baru',
                'kecamatan' => 'Balikpapan Selatan',
                'tipe' => 'RSKM',
                'kelas' => 'C',
                'tempat_tidur' => 1,
                'tenaga_medis' => 56,
                'tenaga_non_medis' => 51,
                'latitude' => -1.243112,
                'longitude' => 116.862694,
            ],
            [
                'nama' => 'Rumah Sakit Ibu dan Anak Asih Balikpapan',
                'alamat' => 'Jalan Sepinggan Baru No.104, Sepinggan',
                'kelurahan' => 'Sepinggan',
                'kecamatan' => 'Balikpapan Selatan',
                'tipe' => 'RSIA',
                'kelas' => 'C',
                'tempat_tidur' => 14,
                'tenaga_medis' => 109,
                'tenaga_non_medis' => 100,
                'latitude' => -1.255118,
                'longitude' => 116.906457,
            ],
            [
                'nama' => 'Rumah Sakit Hermina Balikpapan',
                'alamat' => 'Jalan Sepinggan Baru No.45, Sepinggan',
                'kelurahan' => 'Sepinggan Baru',
                'kecamatan' => 'Balikpapan Selatan',
                'tipe' => 'RSU',
                'kelas' => 'C',
                'tempat_tidur' => 70,
                'tenaga_medis' => 308,
                'tenaga_non_medis' => 222,
                'latitude' => -1.230073,
                'longitude' => 116.874332,
            ],
            [
                'nama' => 'Rumah Sakit Medika Utama Manggar',
                'alamat' => 'Jalan Mulawarman No.24, Manggar Baru',
                'kelurahan' => 'Manggar Baru',
                'kecamatan' => 'Balikpapan Timur',
                'tipe' => 'RSU',
                'kelas' => 'D',
                'tempat_tidur' => 15,
                'tenaga_medis' => 103,
                'tenaga_non_medis' => 183,
                'latitude' => -1.21903,
                'longitude' => 116.969005,
            ],
        ];

        foreach ($hospitals as $hospital) {
            $kecamatanId = $kecamatanMap[$hospital['kecamatan']] ?? null;
            
            // Build description with detailed hospital information
            $deskripsi = sprintf(
                "Tipe: %s | Kelas: %s | Tempat Tidur: %d | Tenaga Medis: %d | Tenaga Non-Medis: %d | Kelurahan: %s",
                $hospital['tipe'],
                $hospital['kelas'],
                $hospital['tempat_tidur'],
                $hospital['tenaga_medis'],
                $hospital['tenaga_non_medis'],
                $hospital['kelurahan']
            );

            DB::table('infrastrukturs')->insert([
                'nama' => $hospital['nama'],
                'kategori' => 'rumah_sakit',
                'sub_kategori' => $hospital['tipe'] . ' Kelas ' . $hospital['kelas'],
                'alamat' => $hospital['alamat'],
                'latitude' => $hospital['latitude'],
                'longitude' => $hospital['longitude'],
                'kecamatan_id' => $kecamatanId,
                'deskripsi' => $deskripsi,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        $this->command->info('✓ Successfully seeded 15 hospital records');
    }
}
