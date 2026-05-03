<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class AdminInvestmentController extends Controller
{
    public function dashboard()
    {
        $counts = [
            'infrastruktur' => DB::table('infrastrukturs')->count(),
            'peluang' => DB::table('peluang_investasis')->count(),
            'regulasi' => DB::table('regulasis')->count(),
            'kecamatan' => DB::table('kecamatans')->count(),
            'statistik' => DB::table('statistiks')->count(),
            'messages' => DB::table('contact_messages')->count(),
            'unread_messages' => DB::table('contact_messages')->where('is_read', false)->count(),
        ];

        return Inertia::render('admin/dashboard', [
            'counts' => $counts,
        ]);
    }

    public function infrastrukturIndex()
    {
        $data = DB::table('infrastrukturs')
            ->leftJoin('kecamatans', 'infrastrukturs.kecamatan_id', '=', 'kecamatans.id')
            ->select('infrastrukturs.*', 'kecamatans.nama as kecamatan_nama')
            ->orderByDesc('infrastrukturs.id')
            ->get();

        $kecamatans = DB::table('kecamatans')->get();

        return Inertia::render('admin/infrastruktur/index', [
            'infrastrukturs' => $data,
            'kecamatans' => $kecamatans,
        ]);
    }

    public function infrastrukturStore(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'kategori' => 'required|in:bandara,hotel,pariwisata,pelabuhan,pendidikan,rumah_sakit',
            'sub_kategori' => 'nullable|string|max:255',
            'alamat' => 'nullable|string',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'kecamatan_id' => 'nullable|exists:kecamatans,id',
            'telepon' => 'nullable|string|max:50',
            'website' => 'nullable|string|max:255',
            'deskripsi' => 'nullable|string',
            'gambar' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('gambar')) {
            $validated['gambar'] = $request->file('gambar')->store('infrastruktur', 'public');
        }

        DB::table('infrastrukturs')->insert([
            ...$validated,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Infrastruktur berhasil ditambahkan');
    }

    public function infrastrukturUpdate(Request $request, $id)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'kategori' => 'required|in:bandara,hotel,pariwisata,pelabuhan,pendidikan,rumah_sakit',
            'sub_kategori' => 'nullable|string|max:255',
            'alamat' => 'nullable|string',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'kecamatan_id' => 'nullable|exists:kecamatans,id',
            'telepon' => 'nullable|string|max:50',
            'website' => 'nullable|string|max:255',
            'deskripsi' => 'nullable|string',
            'gambar' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('gambar')) {
            $oldData = DB::table('infrastrukturs')->where('id', $id)->first();
            if ($oldData && $oldData->gambar) {
                Storage::disk('public')->delete($oldData->gambar);
            }
            $validated['gambar'] = $request->file('gambar')->store('infrastruktur', 'public');
        }

        DB::table('infrastrukturs')->where('id', $id)->update([
            ...$validated,
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Infrastruktur berhasil diperbarui');
    }

    public function infrastrukturDestroy($id)
    {
        $data = DB::table('infrastrukturs')->where('id', $id)->first();
        if ($data && $data->gambar) {
            Storage::disk('public')->delete($data->gambar);
        }
        
        DB::table('infrastrukturs')->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Infrastruktur berhasil dihapus');
    }

    public function peluangIndex()
    {
        $data = DB::table('peluang_investasis')
            ->leftJoin('kecamatans', 'peluang_investasis.kecamatan_id', '=', 'kecamatans.id')
            ->select('peluang_investasis.*', 'kecamatans.nama as kecamatan_nama')
            ->orderByDesc('peluang_investasis.id')
            ->get();

        $kecamatans = DB::table('kecamatans')->get();

        return Inertia::render('admin/peluang/index', [
            'peluangs' => $data,
            'kecamatans' => $kecamatans,
        ]);
    }

    public function peluangStore(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'sektor' => 'required|in:pariwisata,industri,perdagangan,jasa,properti,infrastruktur',
            'deskripsi' => 'required|string',
            'nilai_investasi' => 'nullable|numeric|min:0',
            'luas_lahan' => 'nullable|numeric|min:0',
            'lokasi' => 'required|string|max:255',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'kecamatan_id' => 'nullable|exists:kecamatans,id',
            'status' => 'required|in:tersedia,proses,terealisasi',
        ]);

        DB::table('peluang_investasis')->insert([
            ...$validated,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Peluang investasi berhasil ditambahkan');
    }

    public function peluangUpdate(Request $request, $id)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'sektor' => 'required|in:pariwisata,industri,perdagangan,jasa,properti,infrastruktur',
            'deskripsi' => 'required|string',
            'nilai_investasi' => 'nullable|numeric|min:0',
            'luas_lahan' => 'nullable|numeric|min:0',
            'lokasi' => 'required|string|max:255',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'kecamatan_id' => 'nullable|exists:kecamatans,id',
            'status' => 'required|in:tersedia,proses,terealisasi',
        ]);

        DB::table('peluang_investasis')->where('id', $id)->update([
            ...$validated,
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Peluang investasi berhasil diperbarui');
    }

    public function peluangDestroy($id)
    {
        DB::table('peluang_investasis')->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Peluang investasi berhasil dihapus');
    }

    public function regulasiIndex()
    {
        $data = DB::table('regulasis')->orderByDesc('id')->get();

        return Inertia::render('admin/regulasi/index', [
            'regulasis' => $data,
        ]);
    }

    public function regulasiStore(Request $request)
    {
        $validated = $request->validate([
            'nomor' => 'required|string|max:255',
            'judul' => 'required|string|max:255',
            'jenis' => 'required|in:perda,perwali,sk,sop',
            'ringkasan' => 'nullable|string',
            'file_pdf' => 'nullable|file|mimes:pdf|max:10240', // Max 10MB
            'link_external' => 'nullable|url|max:255',
            'tanggal_ditetapkan' => 'nullable|date',
        ]);

        $filePath = null;
        if ($request->hasFile('file_pdf')) {
            $file = $request->file('file_pdf');
            $filename = time() . '_' . $file->getClientOriginalName();
            $filePath = $file->storeAs('regulasi/pdf', $filename, 'public');
        }

        DB::table('regulasis')->insert([
            ...$validated,
            'file_pdf' => $filePath ? '/storage/' . $filePath : null,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Regulasi berhasil ditambahkan');
    }

    public function regulasiUpdate(Request $request, $id)
    {
        $validated = $request->validate([
            'nomor' => 'required|string|max:255',
            'judul' => 'required|string|max:255',
            'jenis' => 'required|in:perda,perwali,sk,sop',
            'ringkasan' => 'nullable|string',
            'file_pdf' => 'nullable|file|mimes:pdf|max:10240', // Max 10MB
            'link_external' => 'nullable|url|max:255',
            'tanggal_ditetapkan' => 'nullable|date',
        ]);

        $updateData = collect($validated)->except(['file_pdf'])->toArray();

        if ($request->hasFile('file_pdf')) {
            
            $currentRegulasi = DB::table('regulasis')->where('id', $id)->first();
            if ($currentRegulasi && $currentRegulasi->file_pdf) {
                $oldPath = str_replace('/storage/', '', $currentRegulasi->file_pdf);
                if (Storage::disk('public')->exists($oldPath)) {
                    Storage::disk('public')->delete($oldPath);
                }
            }

            $file = $request->file('file_pdf');
            $filename = time() . '_' . Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)) . '.pdf';
            $filePath = $file->storeAs('regulasi/pdf', $filename, 'public');
            $updateData['file_pdf'] = '/storage/' . $filePath;
        }

        DB::table('regulasis')->where('id', $id)->update([
            ...$updateData,
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Regulasi berhasil diperbarui');
    }

    public function regulasiDestroy($id)
    {
        $regulasi = DB::table('regulasis')->where('id', $id)->first();
        
        if ($regulasi && $regulasi->file_pdf) {
            $filePath = str_replace('/storage/', '', $regulasi->file_pdf);
            Storage::disk('public')->delete($filePath);
        }

        DB::table('regulasis')->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Regulasi berhasil dihapus');
    }

    public function statistikIndex()
    {
        $data = DB::table('statistiks')->orderBy('urutan')->get();

        return Inertia::render('admin/statistik/index', [
            'statistiks' => $data,
        ]);
    }

    public function statistikStore(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'nilai' => 'required|string|max:255',
            'satuan' => 'nullable|string|max:100',
            'ikon' => 'nullable|string|max:100',
            'urutan' => 'nullable|integer|min:0',
        ]);

        DB::table('statistiks')->insert([
            ...$validated,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Statistik berhasil ditambahkan');
    }

    public function statistikUpdate(Request $request, $id)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'nilai' => 'required|string|max:255',
            'satuan' => 'nullable|string|max:100',
            'ikon' => 'nullable|string|max:100',
            'urutan' => 'nullable|integer|min:0',
        ]);

        DB::table('statistiks')->where('id', $id)->update([
            ...$validated,
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Statistik berhasil diperbarui');
    }

    public function statistikDestroy($id)
    {
        DB::table('statistiks')->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Statistik berhasil dihapus');
    }

    public function kecamatanIndex()
    {
        $data = DB::table('kecamatans')->orderBy('nama')->get();

        return Inertia::render('admin/kecamatan/index', [
            'kecamatans' => $data,
        ]);
    }

    public function kecamatanStore(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'populasi' => 'nullable|integer|min:0',
            'luas_km2' => 'nullable|numeric|min:0',
        ]);

        DB::table('kecamatans')->insert([
            ...$validated,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Kecamatan berhasil ditambahkan');
    }

    public function kecamatanUpdate(Request $request, $id)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'populasi' => 'nullable|integer|min:0',
            'luas_km2' => 'nullable|numeric|min:0',
        ]);

        DB::table('kecamatans')->where('id', $id)->update([
            ...$validated,
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Kecamatan berhasil diperbarui');
    }

    public function kecamatanDestroy($id)
    {
        DB::table('kecamatans')->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Kecamatan berhasil dihapus');
    }
}
