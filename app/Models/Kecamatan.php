<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Kecamatan extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama',
        'latitude',
        'longitude',
        'populasi',
        'luas_km2',
    ];

    protected $casts = [
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'populasi' => 'integer',
        'luas_km2' => 'decimal:2',
    ];

    public function peluangInvestasis()
    {
        return $this->hasMany(PeluangInvestasi::class);
    }

    public function infrastrukturs()
    {
        return $this->hasMany(Infrastruktur::class);
    }
}
