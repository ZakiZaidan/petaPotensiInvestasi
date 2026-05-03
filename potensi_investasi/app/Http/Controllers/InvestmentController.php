<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class InvestmentController extends Controller
{
    public function index()
    {
        $statistiks = DB::table('statistiks')
            ->orderBy('urutan')
            ->get();
        
        $peluangs = DB::table('peluang_investasis')
            ->where('status', 'tersedia')
            ->orderByDesc('created_at')
            ->limit(6)
            ->get();

        return Inertia::render('potensi-investasi', [
            'statistiks' => $statistiks,
            'peluangs' => $peluangs,
        ]);
    }

    public function peta()
    {
        $lokasis = DB::table('infrastrukturs')
            ->join('kecamatans', 'infrastrukturs.kecamatan_id', '=', 'kecamatans.id')
            ->select('infrastrukturs.*', 'kecamatans.nama as kecamatan_nama')
            ->get();

        $peluangs = DB::table('peluang_investasis')
            ->whereNotNull('latitude')
            ->whereNotNull('longitude')
            ->get();

        $kecamatans = DB::table('kecamatans')->get();

        return Inertia::render('peta-interaktif', [
            'lokasis' => $lokasis,
            'peluangs' => $peluangs,
            'kecamatans' => $kecamatans,
        ]);
    }

    public function infrastruktur(Request $request)
    {
        $kategori = $request->query('kategori', 'semua');
        
        $query = DB::table('infrastrukturs')
            ->join('kecamatans', 'infrastrukturs.kecamatan_id', '=', 'kecamatans.id')
            ->select('infrastrukturs.*', 'kecamatans.nama as kecamatan_nama');

        if ($kategori !== 'semua') {
            $query->where('kategori', $kategori);
        }

        $infrastrukturs = $query->get();
        
        $counts = DB::table('infrastrukturs')
            ->select('kategori', DB::raw('count(*) as total'))
            ->groupBy('kategori')
            ->pluck('total', 'kategori');

        return Inertia::render('infrastruktur', [
            'infrastrukturs' => $infrastrukturs,
            'counts' => $counts,
            'kategori' => $kategori,
        ]);
    }

    public function peluang()
    {
        $peluangs = DB::table('peluang_investasis')
            ->leftJoin('kecamatans', 'peluang_investasis.kecamatan_id', '=', 'kecamatans.id')
            ->select('peluang_investasis.*', 'kecamatans.nama as kecamatan_nama')
            ->orderByDesc('created_at')
            ->get();

        return Inertia::render('peluang-investasi', [
            'peluangs' => $peluangs,
        ]);
    }

    public function regulasi()
    {
        $regulasis = DB::table('regulasis')
            ->orderByDesc('tanggal_ditetapkan')
            ->get();

        return Inertia::render('regulasi', [
            'regulasis' => $regulasis,
        ]);
    }

    public function kalkulator()
    {
        return Inertia::render('kalkulator-investasi');
    }

    public function hitungInvestasi(Request $request)
    {
        $request->validate([
            'jenis_usaha' => 'required|string',
            'luas_lahan' => 'required|numeric|min:0',
        ]);

        $jenisUsaha = $request->input('jenis_usaha');
        $luasLahan = $request->input('luas_lahan');

        // Simulasi perhitungan biaya (data dummy)
        $tarifDasar = [
            'hotel' => 50000000,
            'restoran' => 15000000,
            'industri' => 75000000,
            'perdagangan' => 25000000,
            'jasa' => 20000000,
            'pariwisata' => 35000000,
        ];

        $biayaIMB = ($tarifDasar[$jenisUsaha] ?? 30000000) * ($luasLahan / 100);
        $biayaRetribusi = $biayaIMB * 0.1;
        $biayaAMDAL = $luasLahan > 500 ? 50000000 : 0;
        
        return response()->json([
            'biaya_imb' => $biayaIMB,
            'biaya_retribusi' => $biayaRetribusi,
            'biaya_amdal' => $biayaAMDAL,
            'total' => $biayaIMB + $biayaRetribusi + $biayaAMDAL,
        ]);
    }

    public function profilDaerah()
    {
        // Get all kecamatan data
        $kecamatans = DB::table('kecamatans')->get();
        
        // Get infrastructure counts by category
        $infraCounts = DB::table('infrastrukturs')
            ->select('kategori', DB::raw('count(*) as total'))
            ->groupBy('kategori')
            ->pluck('total', 'kategori');
        
        // Get statistics data from infrastructure counts
        $statistiks = collect([
            (object)[
                'id' => 1,
                'nama' => 'Jumlah Hotel',
                'nilai' => $infraCounts['hotel'] ?? 0,
                'satuan' => 'Unit',
                'urutan' => 1
            ],
            (object)[
                'id' => 2,
                'nama' => 'Jumlah Rumah Sakit',
                'nilai' => $infraCounts['rumah_sakit'] ?? 0,
                'satuan' => 'Unit',
                'urutan' => 2
            ],
            (object)[
                'id' => 3,
                'nama' => 'Destinasi Wisata',
                'nilai' => $infraCounts['pariwisata'] ?? 0,
                'satuan' => 'Lokasi',
                'urutan' => 3
            ],
            (object)[
                'id' => 4,
                'nama' => 'Institusi Pendidikan',
                'nilai' => $infraCounts['pendidikan'] ?? 0,
                'satuan' => 'Unit',
                'urutan' => 4
            ],
            (object)[
                'id' => 5,
                'nama' => 'Lahan Tersedia',
                'nilai' => 2850,
                'satuan' => 'Hektar',
                'urutan' => 5
            ],
            (object)[
                'id' => 6,
                'nama' => 'Pelabuhan',
                'nilai' => $infraCounts['pelabuhan'] ?? 0,
                'satuan' => 'Unit',
                'urutan' => 6
            ]
        ]);
        
        // Calculate totals
        $totalPopulation = $kecamatans->sum('populasi');
        $totalArea = $kecamatans->sum('luas_km2');
        $populationDensity = $totalArea > 0 ? round($totalPopulation / $totalArea, 2) : 0;
        
        return Inertia::render('profil-daerah', [
            'kecamatans' => $kecamatans,
            'infraCounts' => $infraCounts,
            'statistiks' => $statistiks,
            'summary' => [
                'total_population' => $totalPopulation,
                'total_area' => round($totalArea, 2),
                'population_density' => $populationDensity,
                'total_kecamatan' => $kecamatans->count(),
            ],
        ]);
    }

    public function kontak()
    {
        return Inertia::render('kontak');
    }

    // API Endpoints
    public function apiLocations()
    {
        return response()->json(
            DB::table('infrastrukturs')
                ->join('kecamatans', 'infrastrukturs.kecamatan_id', '=', 'kecamatans.id')
                ->select('infrastrukturs.*', 'kecamatans.nama as kecamatan_nama')
                ->get()
        );
    }

    public function apiStatistics()
    {
        return response()->json(
            DB::table('statistiks')->orderBy('urutan')->get()
        );
    }
}
