<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Tabel Kecamatan
        Schema::create('kecamatans', function (Blueprint $table) {
            $table->id();
            $table->string('nama');
            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 11, 8)->nullable();
            $table->integer('populasi')->default(0);
            $table->decimal('luas_km2', 10, 2)->nullable();
            $table->timestamps();
        });

        // Tabel Infrastruktur
        Schema::create('infrastrukturs', function (Blueprint $table) {
            $table->id();
            $table->string('nama');
            $table->enum('kategori', ['bandara', 'hotel', 'pariwisata', 'pelabuhan', 'pendidikan', 'rumah_sakit']);
            $table->string('sub_kategori')->nullable(); // bintang 1-5, melati, etc
            $table->text('alamat')->nullable();
            $table->decimal('latitude', 10, 8);
            $table->decimal('longitude', 11, 8);
            $table->foreignId('kecamatan_id')->nullable()->constrained('kecamatans')->nullOnDelete();
            $table->string('telepon')->nullable();
            $table->string('website')->nullable();
            $table->text('deskripsi')->nullable();
            $table->string('gambar')->nullable();
            $table->timestamps();
        });

        // Tabel Peluang Investasi
        Schema::create('peluang_investasis', function (Blueprint $table) {
            $table->id();
            $table->string('judul');
            $table->enum('sektor', ['pariwisata', 'industri', 'perdagangan', 'jasa', 'properti', 'infrastruktur']);
            $table->text('deskripsi');
            $table->decimal('nilai_investasi', 15, 2)->nullable();
            $table->decimal('luas_lahan', 10, 2)->nullable();
            $table->string('lokasi');
            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 11, 8)->nullable();
            $table->foreignId('kecamatan_id')->nullable()->constrained('kecamatans')->nullOnDelete();
            $table->string('status')->default('tersedia'); // tersedia, proses, terealisasi
            $table->string('gambar')->nullable();
            $table->timestamps();
        });

        // Tabel Regulasi
        Schema::create('regulasis', function (Blueprint $table) {
            $table->id();
            $table->string('nomor');
            $table->string('judul');
            $table->enum('jenis', ['perda', 'perwali', 'sk', 'sop']);
            $table->text('ringkasan')->nullable();
            $table->string('file_pdf')->nullable();
            $table->string('link_external')->nullable();
            $table->date('tanggal_ditetapkan')->nullable();
            $table->timestamps();
        });

        // Tabel Statistik
        Schema::create('statistiks', function (Blueprint $table) {
            $table->id();
            $table->string('nama');
            $table->string('nilai');
            $table->string('satuan')->nullable();
            $table->string('ikon')->nullable();
            $table->integer('urutan')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('statistiks');
        Schema::dropIfExists('regulasis');
        Schema::dropIfExists('peluang_investasis');
        Schema::dropIfExists('infrastrukturs');
        Schema::dropIfExists('kecamatans');
    }
};
