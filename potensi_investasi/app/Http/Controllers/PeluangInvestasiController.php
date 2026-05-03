<?php

namespace App\Http\Controllers;

use App\Models\PeluangInvestasi;
use App\Models\Kecamatan;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class PeluangInvestasiController extends Controller
{
    // Public: Show detail page
    public function show($id)
    {
        $peluang = PeluangInvestasi::with('kecamatan')->findOrFail($id);
        
        return Inertia::render('peluang-detail', [
            'peluang' => $peluang
        ]);
    }

    // Admin: List all
    public function index()
    {
        $peluangs = PeluangInvestasi::with('kecamatan')
            ->orderBy('created_at', 'desc')
            ->get();
        
        $kecamatans = Kecamatan::orderBy('nama')->get();

        return Inertia::render('admin/peluang/index', [
            'peluangs' => $peluangs,
            'kecamatans' => $kecamatans
        ]);
    }

    // Admin: Show create form
    public function create()
    {
        $kecamatans = Kecamatan::orderBy('nama')->get();

        return Inertia::render('admin/peluang/create', [
            'kecamatans' => $kecamatans
        ]);
    }

    // Admin: Store new
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kbu' => 'nullable|string|max:255',
            'tahun' => 'nullable|integer|min:2000|max:2100',
            'sektor' => 'required|in:pariwisata,industri,perdagangan,jasa,properti,infrastruktur',
            'deskripsi' => 'required|string',
            'deskripsi_lengkap' => 'nullable|string',
            'nilai_investasi' => 'nullable|numeric|min:0',
            'irr' => 'nullable|numeric',
            'npv' => 'nullable|numeric',
            'payback_period' => 'nullable|numeric|min:0',
            'luas_lahan' => 'nullable|numeric|min:0',
            'lokasi' => 'required|string',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'kecamatan_id' => 'nullable|exists:kecamatans,id',
            'status' => 'required|in:tersedia,proses,terealisasi',
            'gambar' => 'nullable|image|max:2048',
            'dokumentasi.*' => 'nullable|file|max:5120',
        ]);

        // Handle hero image upload
        if ($request->hasFile('gambar')) {
            $validated['gambar'] = $request->file('gambar')->store('peluang', 'public');
        }

        // Handle documentation files upload
        if ($request->hasFile('dokumentasi')) {
            $dokumentasiPaths = [];
            foreach ($request->file('dokumentasi') as $file) {
                $dokumentasiPaths[] = $file->store('peluang/dokumentasi', 'public');
            }
            $validated['dokumentasi'] = $dokumentasiPaths;
        }

        PeluangInvestasi::create($validated);

        return redirect()->route('admin.investasi.peluang.index')->with('success', 'Peluang investasi berhasil ditambahkan');
    }

    // Admin: Show edit form
    public function edit($id)
    {
        $peluang = PeluangInvestasi::findOrFail($id);
        $kecamatans = Kecamatan::orderBy('nama')->get();

        return Inertia::render('admin/peluang/edit', [
            'peluang' => $peluang,
            'kecamatans' => $kecamatans
        ]);
    }

    // Admin: Update
    public function update(Request $request, $id)
    {
        $peluang = PeluangInvestasi::findOrFail($id);

        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kbu' => 'nullable|string|max:255',
            'tahun' => 'nullable|integer|min:2000|max:2100',
            'sektor' => 'required|in:pariwisata,industri,perdagangan,jasa,properti,infrastruktur',
            'deskripsi' => 'required|string',
            'deskripsi_lengkap' => 'nullable|string',
            'nilai_investasi' => 'nullable|numeric|min:0',
            'irr' => 'nullable|numeric',
            'npv' => 'nullable|numeric',
            'payback_period' => 'nullable|numeric|min:0',
            'luas_lahan' => 'nullable|numeric|min:0',
            'lokasi' => 'required|string',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'kecamatan_id' => 'nullable|exists:kecamatans,id',
            'status' => 'required|in:tersedia,proses,terealisasi',
            'gambar' => 'nullable|image|max:2048',
            'dokumentasi.*' => 'nullable|file|max:5120',
        ]);

        // Handle hero image upload
        if ($request->hasFile('gambar')) {
            // Delete old image
            if ($peluang->gambar) {
                Storage::disk('public')->delete($peluang->gambar);
            }
            $validated['gambar'] = $request->file('gambar')->store('peluang', 'public');
        }

        // Handle documentation files upload
        if ($request->hasFile('dokumentasi')) {
            // Delete old documentation
            if ($peluang->dokumentasi) {
                foreach ($peluang->dokumentasi as $doc) {
                    Storage::disk('public')->delete($doc);
                }
            }
            $dokumentasiPaths = [];
            foreach ($request->file('dokumentasi') as $file) {
                $dokumentasiPaths[] = $file->store('peluang/dokumentasi', 'public');
            }
            $validated['dokumentasi'] = $dokumentasiPaths;
        }

        $peluang->update($validated);

        return redirect()->route('admin.investasi.peluang.index')->with('success', 'Peluang investasi berhasil diupdate');
    }

    // Admin: Delete
    public function destroy($id)
    {
        $peluang = PeluangInvestasi::findOrFail($id);

        // Delete associated files
        if ($peluang->gambar) {
            Storage::disk('public')->delete($peluang->gambar);
        }
        if ($peluang->dokumentasi) {
            foreach ($peluang->dokumentasi as $doc) {
                Storage::disk('public')->delete($doc);
            }
        }

        $peluang->delete();

        return redirect()->route('admin.investasi.peluang.index')->with('success', 'Peluang investasi berhasil dihapus');
    }
}
