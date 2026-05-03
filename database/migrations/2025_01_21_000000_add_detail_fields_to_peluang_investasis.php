<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('peluang_investasis', function (Blueprint $table) {
            $table->string('kbu')->nullable()->after('judul'); // Kegiatan Berusaha Utama
            $table->integer('tahun')->nullable()->after('kbu'); // Tahun
            $table->decimal('irr', 5, 2)->nullable()->after('nilai_investasi'); // Internal Rate of Return (%)
            $table->decimal('npv', 15, 2)->nullable()->after('irr'); // Net Present Value
            $table->decimal('payback_period', 5, 2)->nullable()->after('npv'); // Payback Period (tahun)
            $table->text('deskripsi_lengkap')->nullable()->after('deskripsi'); // Deskripsi detail
            $table->json('dokumentasi')->nullable()->after('gambar'); // Array of documentation files
        });
    }

    public function down(): void
    {
        Schema::table('peluang_investasis', function (Blueprint $table) {
            $table->dropColumn([
                'kbu',
                'tahun',
                'irr',
                'npv',
                'payback_period',
                'deskripsi_lengkap',
                'dokumentasi'
            ]);
        });
    }
};
