import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    Calculator,
    Building2,
    Hotel,
    Factory,
    ShoppingBag,
    Briefcase,
    Palmtree,
    Info,
    TrendingUp,
} from 'lucide-react';
import { useState } from 'react';

type Hasil = {
    biaya_imb: number;
    biaya_retribusi: number;
    biaya_amdal: number;
    total: number;
} | null;

const jenisUsahaOptions = [
    { value: 'hotel', label: 'Hotel & Penginapan', icon: <Hotel className="h-5 w-5" /> },
    { value: 'restoran', label: 'Restoran & Kuliner', icon: <ShoppingBag className="h-5 w-5" /> },
    { value: 'industri', label: 'Industri & Manufaktur', icon: <Factory className="h-5 w-5" /> },
    { value: 'perdagangan', label: 'Perdagangan & Retail', icon: <ShoppingBag className="h-5 w-5" /> },
    { value: 'jasa', label: 'Jasa & Perkantoran', icon: <Briefcase className="h-5 w-5" /> },
    { value: 'pariwisata', label: 'Pariwisata & Hiburan', icon: <Palmtree className="h-5 w-5" /> },
];

function formatRupiah(num: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(num);
}

export default function KalkulatorInvestasi() {
    const [jenisUsaha, setJenisUsaha] = useState('');
    const [luasLahan, setLuasLahan] = useState('');
    const [hasil, setHasil] = useState<Hasil>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await fetch('/investasi/hitung', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    jenis_usaha: jenisUsaha,
                    luas_lahan: parseFloat(luasLahan),
                }),
            });

            const data = await response.json();
            setHasil(data);
        } catch (error) {
            console.error('Error calculating:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const resetForm = () => {
        setJenisUsaha('');
        setLuasLahan('');
        setHasil(null);
    };

    return (
        <>
            <Head title="Kalkulator Investasi - Potensi Investasi Balikpapan">
                <meta name="csrf-token" content={document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''} />
            </Head>

            <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 font-[Plus_Jakarta_Sans]">
                {/* Header */}
                <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/investasi"
                                className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100"
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </Link>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#0369a1]">
                                    <Calculator className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h1 className="font-bold text-slate-800">Kalkulator Investasi</h1>
                                    <p className="text-xs text-slate-500">Simulasi Biaya Perizinan</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-4xl px-4 py-12">
                    {/* Info Box */}
                    <div className="mb-8 flex items-start gap-3 rounded-2xl bg-blue-50 p-4 text-sm text-blue-700">
                        <Info className="mt-0.5 h-5 w-5 shrink-0" />
                        <p>
                            Kalkulator ini memberikan estimasi kasar biaya perizinan berdasarkan jenis usaha
                            dan luas lahan. Hasil perhitungan bersifat simulasi dan dapat berbeda dengan
                            biaya aktual. Hubungi DPMPTSP untuk informasi resmi.
                        </p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-2">
                        {/* Form */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-6 text-lg font-bold text-slate-800">Input Data</h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Jenis Usaha */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-900">
                                        Jenis Usaha
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {jenisUsahaOptions.map((option) => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                onClick={() => setJenisUsaha(option.value)}
                                                className={`flex items-center gap-2 rounded-xl border-2 p-3 text-left text-sm transition-colors ${jenisUsaha === option.value
                                                        ? 'border-[#0ea5e9] bg-[#0ea5e9]/5 text-[#0ea5e9]'
                                                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                                                    }`}
                                            >
                                                {option.icon}
                                                <span>{option.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Luas Lahan */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-900">
                                        Luas Lahan (m²)
                                    </label>
                                    <input
                                        type="number"
                                        value={luasLahan}
                                        onChange={(e) => setLuasLahan(e.target.value)}
                                        placeholder="Contoh: 500"
                                        min="1"
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                    />
                                    <p className="mt-1 text-xs text-slate-400">
                                        Luas lahan di atas 5000 m² memerlukan AMDAL
                                    </p>
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-3">
                                    <button
                                        type="submit"
                                        disabled={!jenisUsaha || !luasLahan || isLoading}
                                        className="flex-1 rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#0369a1] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                                    >
                                        {isLoading ? 'Menghitung...' : 'Hitung Estimasi'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="rounded-xl border border-slate-200 px-6 py-3 font-medium text-slate-600 hover:bg-slate-50"
                                    >
                                        Reset
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Results */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-6 text-lg font-bold text-slate-800">Hasil Simulasi</h2>

                            {hasil ? (
                                <div className="space-y-4">
                                    <div className="rounded-xl bg-slate-50 p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-slate-600">Biaya IMB/PBG</span>
                                            <span className="font-semibold text-slate-800">
                                                {formatRupiah(hasil.biaya_imb)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-slate-50 p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-slate-600">Retribusi Daerah</span>
                                            <span className="font-semibold text-slate-800">
                                                {formatRupiah(hasil.biaya_retribusi)}
                                            </span>
                                        </div>
                                    </div>
                                    {hasil.biaya_amdal > 0 && (
                                        <div className="rounded-xl bg-amber-50 p-4">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-amber-700">Biaya AMDAL</span>
                                                <span className="font-semibold text-amber-800">
                                                    {formatRupiah(hasil.biaya_amdal)}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                    <div className="rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#0369a1] p-4 text-white">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="text-sm text-white/80">Total Estimasi</span>
                                                <p className="text-2xl font-bold">{formatRupiah(hasil.total)}</p>
                                            </div>
                                            <TrendingUp className="h-10 w-10 text-white/30" />
                                        </div>
                                    </div>

                                    <p className="text-center text-xs text-slate-400">
                                        * Estimasi ini bersifat simulasi. Untuk informasi resmi, hubungi DPMPTSP.
                                    </p>
                                </div>
                            ) : (
                                <div className="flex h-64 items-center justify-center text-center">
                                    <div>
                                        <Calculator className="mx-auto mb-4 h-16 w-16 text-slate-200" />
                                        <p className="text-slate-400">
                                            Pilih jenis usaha dan masukkan luas lahan
                                            <br />
                                            untuk melihat estimasi biaya
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
