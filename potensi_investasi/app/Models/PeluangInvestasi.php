<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PeluangInvestasi extends Model
{
    use HasFactory;

    protected $fillable = [
        'judul',
        'kbu',
        'tahun',
        'sektor',
        'deskripsi',
        'deskripsi_lengkap',
        'nilai_investasi',
        'irr',
        'npv',
        'payback_period',
        'luas_lahan',
        'lokasi',
        'latitude',
        'longitude',
        'kecamatan_id',
        'status',
        'gambar',
        'dokumentasi',
    ];

    protected $casts = [
        'nilai_investasi' => 'decimal:2',
        'irr' => 'decimal:2',
        'npv' => 'decimal:2',
        'payback_period' => 'decimal:2',
        'luas_lahan' => 'decimal:2',
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'dokumentasi' => 'array',
    ];

    public function kecamatan()
    {
        return $this->belongsTo(Kecamatan::class);
    }
}
