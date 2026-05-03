<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class EducationCsvSeeder extends Seeder
{
    public function run(): void
    {
        // Path to CSV file
        $csvFile = database_path('seeders/data/data scholl.csv');

        if (!file_exists($csvFile)) {
            $this->command->error("File CSV tidak ditemukan: {$csvFile}");
            $this->command->info("Silakan buat file CSV di: database/seeders/data/data scholl.csv");
            return;
        }

        // Get kecamatan IDs
        $kecamatans = DB::table('kecamatans')->pluck('id', 'nama')->toArray();

        $handle = fopen($csvFile, 'r');
        
        // Skip header row
        $header = fgetcsv($handle, 1000, ',');
        
        $count = 0;
        $errors = [];

        while (($data = fgetcsv($handle, 1000, ',')) !== false) {
            try {
                // Expected CSV format: No, Nama, Alamat, Kelurahan, Kecamatan, Jenis, Latitude, Longitude
                if (count($data) < 8) {
                    $errors[] = "Baris " . ($count + 2) . ": Data tidak lengkap";
                    continue;
                }

                [$no, $nama, $alamat, $kelurahan, $kecamatan, $jenis, $lat, $lng] = $data;

                // Skip if nama is empty
                if (empty(trim($nama))) {
                    continue;
                }

                // Find kecamatan_id
                $kecamatan_id = null;
                foreach ($kecamatans as $kec_nama => $kec_id) {
                    if (stripos($kecamatan, $kec_nama) !== false) {
                        $kecamatan_id = $kec_id;
                        break;
                    }
                }

                // Convert latitude and longitude to float
                $latitude = floatval(str_replace(',', '.', $lat));
                $longitude = floatval(str_replace(',', '.', $lng));

                DB::table('infrastrukturs')->insert([
                    'nama' => trim($nama),
                    'kategori' => 'pendidikan',
                    'sub_kategori' => trim($jenis),
                    'alamat' => trim($alamat),
                    'latitude' => $latitude,
                    'longitude' => $longitude,
                    'kecamatan_id' => $kecamatan_id,
                    'deskripsi' => "Lembaga pendidikan {$jenis} di {$kelurahan}, {$kecamatan}",
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $count++;
            } catch (\Exception $e) {
                $errors[] = "Baris " . ($count + 2) . ": " . $e->getMessage();
            }
        }

        fclose($handle);

        $this->command->info("✓ Berhasil menambahkan {$count} data pendidikan dari CSV");
        
        if (!empty($errors)) {
            $this->command->warn("⚠ Terdapat " . count($errors) . " error:");
            foreach (array_slice($errors, 0, 10) as $error) {
                $this->command->warn("  - {$error}");
            }
            if (count($errors) > 10) {
                $this->command->warn("  ... dan " . (count($errors) - 10) . " error lainnya");
            }
        }
    }
}
