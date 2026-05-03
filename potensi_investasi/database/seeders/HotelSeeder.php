<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class HotelSeeder extends Seeder
{
    public function run(): void
    {
        // Get kecamatan IDs
        $kecamatans = DB::table('kecamatans')->pluck('id', 'nama')->toArray();

        $hotels = [
            ['Grand Jatra Hotel', 'Jl. Jend. Sudirman Komp. E Walk BSB RT. 40 Kel. Gunung Bahagia Kec. Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Bintang 5', 215, -1.272909, 116.859573],
            ['Grand Senyiur Hotel', 'Jl. Ars. Muhammad No. 07 RT. 29 Kelurahan Klandasan Ulu Kecamatan Balikpapan Selatan', 'Klandasan Ulu', 'Balikpapan Kota', 'Bintang 5', 181, -1.273095, 116.833043],
            ['Novotel Hotel', 'Jl. Brigjend Ery Suprjan No. 02 RT. 31 Kelurahan Klandasan Ulu Kecamatan Balikpapan Kota', 'Klandasan Ulu', 'Balikpapan Kota', 'Bintang 5', 198, -1.275568, 116.8348],
            ['Pentacity Hotel', 'Jl. Jend. Sudirman Komp. E Walk BSB RT. 40 Kelurahan Gunung Bahagia Kecamatan Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Bintang 4', 80, -1.274108, 116.856272],
            ['Astara Hotel', 'Jl. Jend. Sudirman Komp. E Walk BSB RT. 40 Kelurahan Gunung Bahagia Kecamatan Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Bintang 4', 663, -1.274733, 116.856819],
            ['Golden Tulip Hotel', 'Jl. Jend Sudirmanno.7 RT.30 Kelurahan Klandasan Ilir Kecamatan Balikpapan Selatan', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 4', 150, -1.27651, 116.845401],
            ['Bahana Surya/Blue Sky', 'Jl. Letjen Suprapto No.01 Kelurahan Marga Sari Kecamatan Balikpapan Barat', 'Marga Sari', 'Balikpapan Barat', 'Bintang 4', 122, -1.238131, 116.827301],
            ['Grand Tiga Mustika Hotel', 'Jl. Ars. Muhammad No. 51 RT. 26 Kelurahan Klandasan Ulu Kecamatan Balikpapan Selatan', 'Klandasan Ulu', 'Balikpapan Kota', 'Bintang 4', 116, -1.273135, 116.832393],
            ['Grand Tjkoro', 'Jl. Marsma R. Iswahyudi No. 01 RT. 03 Kelurahan Sepinggan Raya Kecamatan Balikpapan Selatan', 'Sepinggan Raya', 'Balikpapan Selatan', 'Bintang 4', 148, -1.2625, 116.893627],
            ['Horison Ultima', 'Jl. Marsma R Iswahyudi Kelurahan Sepinggan Kecamatan Balikpapan Selatan', 'Sepinggan Raya', 'Balikpapan Selatan', 'Bintang 4', 130, -1.259803, 116.902135],
            ['Menara Bahtera', 'Jl. Gajah Mada RT. 02 No. 011 Kelurahan Klandasan Ilir Kecamatan Balikpapan Kota', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 4', 182, -1.276052, 116.839173],
            ['The New Benakutai', 'Jl. Jend A. Yani No. 33 Kelurahan Klandasan Ilir Kecamatan Balikpapan Selatan', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 4', 91, -1.275146, 116.838871],
            ['Platinum Hotel', 'Jl. Soekarno Hatta Km. 5 No. 28 RT. 36 Kelurahan Graha Indah Kecamatan Balikpapan Utara', 'Graha Indah', 'Balikpapan Utara', 'Bintang 4', 200, -1.212662, 116.861374],
            ['Swiss Bell Hotel', 'Jl. Jend. Sudirman Komp. Mall Balcony City Lantai P-1 No.- RT. 07 Kelurahan Klandasan Ilir Kecamatan Balikpapan Selatan', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 4', 230, -1.278366, 116.840851],
            ['Four Poins', 'Jl. Pelita Rt 11, Kel Sepinggan Raya, Kec. Balikpapan Selatan', 'Sepinggan Raya', 'Balikpapan Selatan', 'Bintang 4', 138, -1.25658, 116.900053],
            ['Adhika Bahtera Hotel', 'Jl. Gajah Mada RT. 02 No. 011 Kelurahan Klandasan Ilir Kecamatan Balikpapan Kota', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 3', 155, -1.276856, 116.838662],
            ['BDI Town House', 'Jl. Mt Haryono Komp Bdi Rt 82 Kelurahan Gn. Bahagia Kecamatan Balikpapan Sealatan', 'Sungai Nangka', 'Balikpapan Selatan', 'Bintang 3', 85, -1.257753, 116.874239],
            ['Best Inn', 'Jl. Mt. Haryono No. 77 RT. 38 Kelurahan Gunung Bahagia Kecamatan Balikpapan Selatan', 'Gunung Bahagia', 'Balikpapan Selatan', 'Bintang 3', 53, -1.246309, 116.871504],
            ['HER Hotel & Trade Center', 'Jl. Mt Haryono No. 08 RT. 08 Kelurahan Gn. Samarinda Baru Kecamatan Balikpapan Utara', 'Gunung Samarinda Baru', 'Balikpapan Utara', 'Bintang 3', 154, -1.228235, 116.871002],
            ['Ibis Hotel', 'Jl. Brigjend Ery Suparjan No. 02 RT. 35 Kelurahan Klandasan Ulu Kecamatan Balikpapan Kota', 'Klandasan Ulu', 'Balikpapan Kota', 'Bintang 3', 155, -1.275392, 116.834709],
            ['Mega Lestari Hotel', 'Jl. Ars. Muhammad No. 32 Kelurahan Klandasan Ulu Kecamatan Balikpapan Kota', 'Klandasan Ulu', 'Balikpapan Kota', 'Bintang 3', 107, -1.275809, 116.833667],
            ['Mirama Hotel', 'Jl. Apt. Pranoto No. 16 RT. 03 Kelurahan Klandasan Ilir Kecamatan Balikpapan Kota', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 3', 108, -1.274413, 116.837594],
            ['Neo+ Hotel', 'Jl. Letjen Sutoyo Kelurahan Gn. Sari Ulu Kecamatan Balikpapan Tengah', 'Gunung Sari Ulu', 'Balikpapan Tengah', 'Bintang 3', 109, -1.262642, 116.840476],
            ['Pacific Hotel', 'Jl. Jend. A. Yani No. 033 RT. 044 Kelurahan Gunung Sari Ilir Kecamatan Balikpapan Tengah', 'Gunung Sari Ilir', 'Balikpapan Tengah', 'Bintang 3', 101, -1.271158, 116.838162],
            ['Quest Hotel', 'Jl. Jend Sudirman Komp. BSB Blok H. No. 11 RT. 19 Kel. Damai Bahagia Kecamatan Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Bintang 3', 99, -1.274691, 116.85779],
            ['Horison Sagita', 'Jl. Mayjend Sutoyo No. 69 RT. 39 Kelurahan Klandasan Ilir Kecamatan Balikpapan Kota', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 3', 79, -1.270005, 116.844535],
            ['Swiss Bell Inn', 'Jl. Jend. Sudirman, Komp. Sudirman Square, RT.10, No.345, Kelurahan Damai, Kecamatan Balikpapan Kota', 'Damai', 'Balikpapan Kota', 'Bintang 3', 98, -1.271503, 116.852887],
            ['The Star Hill', 'Jl. Pupuk Raya No.17-19 RT.76 Ke;Urahan Damai Bahagia Kecamatan Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Bintang 3', 133, -1.266615, 116.863766],
            ['Whiz Prime Hotel', 'Jl. Jend Sudirman No. 321 RT. 06 Kelurahan Damai Kecamatan Balikpapan Kota', 'Damai', 'Balikpapan Kota', 'Bintang 3', 27, -1.272514, 116.851881],
            ['Zurich Hotel', 'Jl. Jend Sudirman No. 81 RT. 28 Kelurahan Damai Kecamatan Balikpapan Kota', 'Damai Bahagia', 'Balikpapan Selatan', 'Bintang 3', 166, -1.269597, 116.858841],
            ['Royal Suite Hotel', 'Jl. Syarifuddin Yoes No. 125 Sepinggan, Balikpapan Selatan', 'Sepinggan Raya', 'Balikpapan Selatan', 'Bintang 3', 112, -1.254371, 116.900206],
            ['Max One', 'Jl. Mt. Haryono Keluarahan Damai Kecamatan Balikpapan Selatan', 'Damai', 'Balikpapan Kota', 'Bintang 3', 30, -1.262355, 116.859573],
            ['D\'prima Hotel', 'Jl. Mt. Haryono No.78 Rt/Rw 24 Keluarahan Damai Kecamatan Balikpapan Selatan', 'Damai', 'Balikpapan Kota', 'Bintang 3', 73, -1.266035, 116.857306],
            ['Mid Town', 'Jl. Jend Sudirman, Kelurahan Damai Kecamatan Balikpapan Kota', 'Damai', 'Balikpapan Kota', 'Bintang 2', 115, -1.269891, 116.858091],
            ['Buana Lestari Hotel', 'Jl. Jend Sudirmanno. 418 Komp. Pasar Baru Kelurahan Klandasan Ilir Kecamatan Balikpapan Kota', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 2', 50, -1.276942, 116.841089],
            ['City Hotel', 'Jl. Jend. Sudirman RT. 23 No. 45 Kelurahan Klandasan Ulu Kecamatan Balikpapan Kota', 'Damai', 'Balikpapan Kota', 'Bintang 2', 57, -1.27127, 116.854045],
            ['Haai Hotel', 'Jl.Marsma R. Iswahyudi 70 Kelurahan Gn. Bahasi Kecamatan Balikpapan Selatan', 'Sungai Nangka', 'Balikpapan Selatan', 'Bintang 2', 112, -1.260566, 116.884302],
            ['Mutiara Indah Hotel', 'Jl. Mayjend Sutoyo No. 65 RT. 08 Kelurahan Klandasan Ilir Kecamatan Balikpapan Selatan', 'Klandasan Ilir', 'Balikpapan Kota', 'Bintang 2', 38, -1.265859, 116.847493],
            ['Sepinggan Hotel', 'Jl Marsma R Iswahyudi Rt 07 No 60 Kelurahan Sepinggan Raya Kecamatan Balikpapan Selatan', 'Sepinggan Raya', 'Balikpapan Selatan', 'Bintang 2', 101, -1.257268, 116.901529],
            ['Seven Six', 'Jl. Ruhui Rahayu Kelurahan Gn Bahagia Kecamatan Balikpapan Selatan', 'Gunung Bahagia', 'Balikpapan Selatan', 'Bintang 2', 35, -1.240922, 116.87458],
            ['Aiqo', 'Jl. Apt Pranoto No.09 Kelurahan Klndasan Ilir Kecamtan Balikpapan Selatan', 'Gunung Sari Ilir', 'Balikpapan Tengah', 'Bintang 1', 51, -1.274308, 116.837309],
            ['Bandara Cita Amadana Hotel', 'Jl. Marsma R Iswahyudi No.26 Kelurahan Sepinggan Kecamatan Balikpapan Selatan', 'Sungai Nangka', 'Balikpapan Selatan', 'Bintang 1', 41, -1.265883, 116.884012],
            ['Bintang Hotel', 'Jl. Jend Sudirman Kav. 31-34 Kelurahan Klandasan Ulu Kecamatan Balikpapan Kota', 'Klandasan Ulu', 'Balikpapan Kota', 'Bintang 1', 68, -1.279017, 116.824834],
            ['Aida', 'Jl. Jend. Ahmad Yani Rt 05 No 12 Kelurahan Klandasan Ilir Kecamatan Balikpapan Selatan', 'Mekar Sari', 'Balikpapan Tengah', 'Melati', 79, -1.253509, 116.837729],
            ['Andhika Hotel', 'Jl. Semoi No. 36 RT.14 Kelurahan Margo Mulyo Kecamatan Balikpapan Barat', 'Marga Sari', 'Balikpapan Barat', 'Melati', 17, -1.235003, 116.821863],
            ['Asria Syariah Hotel', 'Jl. Mt. Haryono No. 83 RT. 33 Kelurahan Batu Ampar Kecamatan Balikpapan Utara', 'Sepinggan Baru', 'Balikpapan Selatan', 'Melati', 42, -1.231319, 116.875298],
            ['Athar 88', 'Jl. Amd Manunggal RT. 035 No. Kelurahan Sungai Nangka Kecamatan Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Melati', 74, -1.259632, 116.871402],
            ['Ayu Hotel', 'Jl. Pangeran Antasari No. 18 RT. 01 Kelurahan Karang Rejo Kecamatan Balikpapan Tengah', 'Karang Rejo', 'Balikpapan Tengah', 'Melati', 46, -1.253251, 116.838871],
            ['Az-Zahra Hotel', 'Jl. Ruhui Rahayu Kelurahan Gn Bahagia Kecamatan Balikpapan Selatan', 'Gunung Bahagia', 'Balikpapan Selatan', 'Melati', 15, -1.242171, 116.876849],
            ['Beriman Hotel', 'Jl. Soekarno Hatta Km 4 Kelurahan Batu Ampar Kecamatan Balikpapan Utara', 'Batu Ampar', 'Balikpapan Utara', 'Melati', 15, -1.216564, 116.854707],
            ['Budiman Hotel', 'Jl. Jend Ahmad Yani No.34 RT. 01 Kelurahan Klandasan Ilir Kecamatan Balikpapan Kota', 'Klandasan Ilir', 'Balikpapan Kota', 'Melati', 26, -1.274363, 116.83849],
            ['Citra Rasa Nusantara', 'Jl. Gajah Mada No. 76 Kelurahan Klnadasan Ilir Kecamatan Balikpapan Selatan', 'Klandasan Ilir', 'Balikpapan Kota', 'Melati', 78, -1.276099, 116.83758],
            ['Djang Djaya Hotel', 'Jl. Ruhui Rahayu RT. 32 No. 130 Kelurahan Gn Bahagia Kecamatan Balikpapan Selatan', 'Gunung Bahagia', 'Balikpapan Selatan', 'Melati', 23, -1.24234, 116.880224],
            ['Djang Jaya 2 Hotel', 'Jl. Syarifuddin Yos RT. 50 Kelurahan Gn Bahagia Kecamatan Balikpapan Selatan', 'Gunung Bahagia', 'Balikpapan Selatan', 'Melati', 20, -1.234661, 116.888925],
            ['Golden Sun', 'Jl. Luhui Rahayu RT.32 Kel, Gunung Bahagia. Bpn Selatan', 'Gunung Bahagia', 'Balikpapan Selatan', 'Melati', 24, -1.242345, 116.879556],
            ['Hemra Hotel', 'Jl. Mt. Haryono (Dam) No. 05 Kelurahan Damai Kecamatan Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Melati', 33, -1.26126, 116.862115],
            ['J-Icon Hotel', 'Jl. Jend. Sudirman Komp. BSB G-Soho Tower No. 47 RT. 19 Kelurahan Damai Bahagia Kecamatan Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Melati', 30, -1.273063, 116.85969],
            ['Jakarta Hotel', 'Jl. Soekarno Hatta Km 3.5 RT. 36 Kelurahan Batu Ampar Kecamatan Balikpapan Utara', 'Batu Ampar', 'Balikpapan Utara', 'Melati', 35, -1.217634, 116.849833],
            ['Jelita', 'Jl. Jend Sudirman RT.027 No. 11 Klandasan Ilir Kecamatan Balikpapan Kota', 'Gunung Sari Ulu', 'Balikpapan Tengah', 'Melati', 30, -1.259988, 116.840969],
            ['Kharisma Hotel', 'Jl. Pandan Sari Rt 17no 31 Kelurahan Margasari Kecamatan Balikpapan Barat', 'Marga Sari', 'Balikpapan Barat', 'Melati', 8, -1.235719, 116.824773],
            ['Mahakam Hotel', 'Jl. Soekarno Hatta RT. 49 No. 02 Kelurahan Karang Rejo Kecamatan Balikpapan Tengah', 'Karang Rejo', 'Balikpapan Tengah', 'Melati', 31, -1.241958, 116.836509],
            ['Mahkota Intan Syariah Hotel', 'Jl. Letjend Suprapto No. 06 RT. 028 Kelurahan Baru Tengah Kecamatan Balikpapan Barat', 'Baru Tengah', 'Balikpapan Barat', 'Melati', 25, -1.232592, 116.814156],
            ['Malindo', 'Jl. Beler Kelurahan Damai Kecamatan Balikpapan Selatan', 'Gunung Sari Ulu', 'Balikpapan Tengah', 'Melati', 19, -1.251679, 116.851744],
            ['Mentari Hotel', 'Jl. Letjend. S. Parman No. 7a RT. 05 Kel. Gn. Sari Ulu Kecamatan Balikpapan Tengah', 'Gunung Sari Ulu', 'Balikpapan Tengah', 'Melati', 12, -1.261981, 116.845405],
            ['Mitra Amanah Hotel', 'Jl. Ars. Muhammad No. 31 Kelurahan Klandasan Ulu Kecamatan Balikpapan Selatan', 'Klandasan Ulu', 'Balikpapan Kota', 'Melati', 46, -1.275625, 116.833508],
            ['Pavilliun Hotel', 'Jl. Adil Makmur Blok 9 No. 34 RT. 23 Kelurahan Baru Ilir Kecamatan Balikpapan Barat', 'Baru Ilir', 'Balikpapan Barat', 'Melati', 43, -1.234061, 116.825073],
            ['Penginapan Diana', 'Jl Mulawarman RT.35 (Depan Asrama Haji) Kelurahan Manggar Kecamatanb Balikpapan Timur', 'Manggar', 'Balikpapan Timur', 'Melati', 27, -1.225566, 116.962739],
            ['Penginapan Murni', 'Jl. Jend Ahmad Yani (Mon. Adipura) Ke;Urahan Gn. Sari Ulu Kecamatan Balikpapan Tengah', 'Sumber Rejo', 'Balikpapan Tengah', 'Melati', 25, -1.254431, 116.838491],
            ['Rafly Hotel', 'Jl. Komp. Balikpapan Regency Blok H-5 No 3-5 Sepinggan Baru Balikpapan Selatan', 'Sepinggan Baru', 'Balikpapan Selatan', 'Melati', 22, -1.232601, 116.888593],
            ['Sejati Hotel', 'Jl. Mt Haryono No. 02 Rt 60 Kelurahan Damai Kecamatan Balikpapan Selatan', 'Damai Baru', 'Balikpapan Selatan', 'Melati', 25, -1.248206, 116.87047],
            ['Seroja Hotel', 'Jl. A. Yani No.85 Kelurahan Gn. Sari Ilir Kecamatan Balikpapan Tengah', 'Karang Jati', 'Balikpapan Tengah', 'Melati', 16, -1.25063, 116.836436],
            ['Simpatik Hotel', 'Jl, Jend. Sudirman No. 65 Kelurahan Gn. Bahagia Kecamatan Balikpapan Selatan', 'Damai Bahagia', 'Balikpapan Selatan', 'Melati', 11, -1.275709, 116.863643],
            ['Sinar Jaya Hotel', 'Jl. Letjen Supraptman Kelurahan Baru Ilir Kecamatan Balikpapan Barat', 'Baru Ilir', 'Balikpapan Barat', 'Melati', 23, -1.233589, 116.823603],
            ['Sinar Lumayan Hotel', 'Jl. Jend. A. Yani No. 49 RT. 05 Kelurahan Mekar Sari Kecamatan Balikpapan Tengah', 'Mekar Sari', 'Balikpapan Tengah', 'Melati', 20, -1.253965, 116.8381],
            ['Sinderella Hotel', 'Jl. Meyjen Sutoyo No.62 RT.37 Kelurahan Gn. Sari Ulu Kecamatan Balikpapan Kota', 'Klandasan Ilir', 'Balikpapan Kota', 'Melati', 29, -1.272376, 116.845251],
            ['Wisma Barru', 'Jl Mulawarman RT.32 Kelurahan Manggar Kecamatan Balikpapan Timur', 'Manggar', 'Balikpapan Timur', 'Melati', 11, -1.224749, 116.964007],
            ['Wisma Pantai Pertamina', 'Jl. Yos Sudarso Kelurahan Prapatan Kecamatan Balikpapan Kota', 'Prapatan', 'Balikpapan Kota', 'Melati', 28, -1.280467, 116.815645],
            ['Villa Lembayung', 'Jl. Mulawarman RT. 4 Kelurahan Teritip Kecamatan Balikpapan Timur', 'Teritip', 'Balikpapan Timur', 'Villa', 5, -1.17782, 117.012856],
            ['Villa Srikandi', 'Jl. Mulawarman RT. 4 Kelurahan Teritip Kecamatan Balikpapan Timur', 'Teritip', 'Balikpapan Timur', 'Villa', 2, -1.176072, 117.013383],
            ['Villa Dolphin', 'Jl. Mulawarman RT. 4 Kelurahan Teritip Kecamatan Balikpapan Timur', 'Teritip', 'Balikpapan Timur', 'Villa', 12, -1.175766, 117.013503],
            ['Villa Garcia', 'Jl. Mulawarman RT. 4 Kelurahan Teritip Kecamatan Balikpapan Timur', 'Teritip', 'Balikpapan Timur', 'Villa', 1, -1.180991, 117.012071],
        ];

        foreach ($hotels as $hotel) {
            [$nama, $alamat, $kelurahan, $kecamatan, $sub_kategori, $kamar, $lat, $lng] = $hotel;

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
                'kategori' => 'hotel',
                'sub_kategori' => $sub_kategori . ' (' . $kamar . ' kamar)',
                'alamat' => $alamat,
                'latitude' => $lat,
                'longitude' => $lng,
                'kecamatan_id' => $kecamatan_id,
                'deskripsi' => 'Hotel ' . $sub_kategori . ' dengan ' . $kamar . ' kamar di ' . $kelurahan,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        $this->command->info('Berhasil menambahkan ' . count($hotels) . ' data hotel');
    }
}
