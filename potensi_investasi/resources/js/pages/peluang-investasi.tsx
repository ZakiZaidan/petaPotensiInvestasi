import { Head, Link } from '@inertiajs/react';
import PublicNavbar from '@/components/public-navbar';
import PublicFooter from '@/components/public-footer';
import {
    Building2,
    Factory,
    MapPin,
    Palmtree,
    ShoppingBag,
    Briefcase,
    Home,
    HardHat,
    TrendingUp,
} from 'lucide-react';
import { useState } from 'react';

type Peluang = {
    id: number;
    judul: string;
    sektor: string;
    deskripsi: string;
    nilai_investasi: number;
    luas_lahan: number | null;
    lokasi: string;
    latitude: number | null;
    longitude: number | null;
    kecamatan_nama: string | null;
    status: string;
    gambar: string | null;
};

type Props = {
    peluangs: Peluang[];
};

const sektorConfig: Record<string, { color: string; bgColor: string; icon: React.ReactNode }> = {
    pariwisata: { color: '#10b981', bgColor: 'bg-emerald-50', icon: <Palmtree className="h-6 w-6" /> },
    industri: { color: '#3b82f6', bgColor: 'bg-blue-50', icon: <Factory className="h-6 w-6" /> },
    perdagangan: { color: '#f59e0b', bgColor: 'bg-amber-50', icon: <ShoppingBag className="h-6 w-6" /> },
    jasa: { color: '#8b5cf6', bgColor: 'bg-purple-50', icon: <Briefcase className="h-6 w-6" /> },
    properti: { color: '#ec4899', bgColor: 'bg-pink-50', icon: <Home className="h-6 w-6" /> },
    infrastruktur: { color: '#0ea5e9', bgColor: 'bg-sky-50', icon: <HardHat className="h-6 w-6" /> },
};

const statusColors: Record<string, string> = {
    tersedia: 'bg-green-100 text-green-700',
    proses: 'bg-yellow-100 text-yellow-700',
    terealisasi: 'bg-blue-100 text-blue-700',
};

function formatRupiah(num: number): string {
    if (num >= 1_000_000_000_000) {
        return `Rp ${(num / 1_000_000_000_000).toFixed(1)} Triliun`;
    } else if (num >= 1_000_000_000) {
        return `Rp ${(num / 1_000_000_000).toFixed(0)} Miliar`;
    }
    return `Rp ${num.toLocaleString('id-ID')}`;
}

export default function PeluangInvestasi({ peluangs = [] }: Props) {
    const [filterSektor, setFilterSektor] = useState<string>('semua');
    const [filterStatus, setFilterStatus] = useState<string>('semua');

    const filteredData = peluangs.filter((p) => {
        const sektorMatch = filterSektor === 'semua' || p.sektor === filterSektor;
        const statusMatch = filterStatus === 'semua' || p.status === filterStatus;
        return sektorMatch && statusMatch;
    });

    const sektors = Array.from(new Set(peluangs.map((p) => p.sektor)));

    return (
        <>
            <Head title="Peluang Investasi - Potensi Investasi Balikpapan">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=plus-jakarta-sans:400,500,600,700,800"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-slate-50 font-[Plus_Jakarta_Sans]">
                <PublicNavbar activeRoute="/investasi/peluang" />

                <main className="mx-auto max-w-7xl px-4 py-8">
                    {/* Filters */}
                    <div className="mb-8 flex flex-wrap items-center gap-4">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-900">Sektor</label>
                            <select
                                value={filterSektor}
                                onChange={(e) => setFilterSektor(e.target.value)}
                                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                            >
                                <option value="semua">Semua Sektor</option>
                                {sektors.map((s) => (
                                    <option key={s} value={s} className="capitalize">
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-900">Status</label>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                            >
                                <option value="semua">Semua Status</option>
                                <option value="tersedia">Tersedia</option>
                                <option value="proses">Dalam Proses</option>
                                <option value="terealisasi">Terealisasi</option>
                            </select>
                        </div>
                        <div className="ml-auto text-sm text-slate-500">
                            Menampilkan {filteredData.length} dari {peluangs.length} peluang
                        </div>
                    </div>

                    {/* Investment Cards */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredData.map((item) => {
                            const config = sektorConfig[item.sektor] || {
                                color: '#6b7280',
                                bgColor: 'bg-slate-50',
                                icon: <Building2 className="h-6 w-6" />,
                            };

                            return (
                                <div
                                    key={item.id}
                                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg"
                                >
                                    {/* Image/Placeholder */}
                                    <div className={`relative aspect-video ${config.bgColor}`}>
                                        {item.gambar ? (
                                            <img
                                                src={`/storage/${item.gambar}`}
                                                alt={item.judul}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <div
                                                    className="flex h-20 w-20 items-center justify-center rounded-full text-white opacity-80"
                                                    style={{ backgroundColor: config.color }}
                                                >
                                                    {config.icon}
                                                </div>
                                            </div>
                                        )}
                                        <span
                                            className="absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-medium text-white"
                                            style={{ backgroundColor: config.color }}
                                        >
                                            {item.sektor.charAt(0).toUpperCase() + item.sektor.slice(1)}
                                        </span>
                                        <span
                                            className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-medium ${statusColors[item.status] || 'bg-slate-100 text-slate-700'}`}
                                        >
                                            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <div className="p-5">
                                        <h3 className="mb-2 text-lg font-bold text-slate-800 group-hover:text-[#0ea5e9]">
                                            {item.judul}
                                        </h3>
                                        <p className="mb-4 line-clamp-2 text-sm text-slate-500">
                                            {item.deskripsi}
                                        </p>

                                        <div className="mb-4 space-y-2 text-sm">
                                            <p className="flex items-center gap-2 text-slate-600">
                                                <MapPin className="h-4 w-4 text-slate-400" />
                                                {item.lokasi}
                                            </p>
                                            {item.luas_lahan && (
                                                <p className="text-slate-500">
                                                    Luas: {item.luas_lahan.toLocaleString('id-ID')} Ha
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                                            <div>
                                                <p className="text-xs text-slate-400">Nilai Investasi</p>
                                                <p className="text-lg font-bold text-[#0ea5e9]">
                                                    {formatRupiah(item.nilai_investasi)}
                                                </p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Link
                                                    href={`/investasi/peluang/${item.id}`}
                                                    className="rounded-lg bg-[#0ea5e9] px-4 py-2 text-sm font-medium text-white hover:bg-[#0284c7]"
                                                >
                                                    Lihat Detail
                                                </Link>
                                                {item.latitude && item.longitude && (
                                                    <Link
                                                        href={`/investasi/peta?lat=${item.latitude}&lng=${item.longitude}`}
                                                        className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200"
                                                    >
                                                        Lihat Peta
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {filteredData.length === 0 && (
                        <div className="py-16 text-center">
                            <TrendingUp className="mx-auto mb-4 h-16 w-16 text-slate-300" />
                            <p className="text-slate-500">Tidak ada peluang investasi dengan filter ini</p>
                        </div>
                    )}
                </main>

                <PublicFooter />
            </div>
        </>
    );
}
