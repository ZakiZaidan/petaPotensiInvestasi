<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PortSeeder extends Seeder
{
    public function run(): void
    {
        // Get kecamatan IDs
        $kecamatans = DB::table('kecamatans')->pluck('id', 'nama')->toArray();

        $ports = [
            ['Pelabuhan Kampung Baru', 'Jl. 21 Januari', 'Baru Tengah', 'Balikpapan Barat', 'Pelabuhan Angkutan Penumpang', 'Klotok; Speed Boat; Long Boat', 'Penyebrangan ke Kab. Penajam Paser Utara', -1.232896, 116.810763],
            ['Pelabuhan Fery Kariangau / Penyebrangan Kariangau', 'Jl. Sultan Hasanuddin', 'Kariangau', 'Balikpapan Barat', 'Pelabuhan Angkutan Penumpang', 'Kapal Fery', 'Penyebrangan ke Kab. Penajam Paser Utara, Kota Palu dan Kota Mamuju', -1.201106, 116.818291],
            ['Pelabuhan Somber', 'Jl. Suryanata', 'Batu Ampar', 'Balikpapan Utara', 'Pelabuhan Angkutan Barang dan Penumpang', 'Kapal Fery', 'Penyebrangan ke Kota Mamuju', -1.207489, 116.836809],
            ['Pelabuhan Semayang', 'Jl. Yos Sudarso No. 30', 'Prapatan', 'Balikpapan Kota', 'Pelabuhan Angkutan Barang dan Penumpang', 'Kapal Fery', 'Penyebrangan ke kota-kota bagian barat Indonesia', -1.272787, 116.80555],
            ['Pelabuhan Peti Kemas Kariangau (PT. Kaltim Kariangau Terminal)', 'Jl. Pulau Balang', 'Kariangau', 'Balikpapan Barat', 'Pelabuhan Angkutan Barang', 'Kapal Kontainer', 'Domestik dan Internasional dengan jarak >300 Km', -1.16174, 116.779128],
        ];

        foreach ($ports as $port) {
            [$nama, $alamat, $kelurahan, $kecamatan, $jenis, $armada, $rute, $lat, $lng] = $port;

            // Find kecamatan_id
            $kecamatan_id = null;
            foreach ($kecamatans as $kec_nama => $kec_id) {
                if (stripos($kecamatan, $kec_nama) !== false) {
                    $kecamatan_id = $kec_id;
                    break;
                }
            }

            DB::table('infrastrukturs')->insert([
                'nama' => $nama,
                'kategori' => 'pelabuhan',
                'sub_kategori' => $jenis,
                'alamat' => $alamat,
                'latitude' => $lat,
                'longitude' => $lng,
                'kecamatan_id' => $kecamatan_id,
                'deskripsi' => "Armada: {$armada}. Rute: {$rute}",
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        $this->command->info('Berhasil menambahkan ' . count($ports) . ' data pelabuhan');
    }
}
