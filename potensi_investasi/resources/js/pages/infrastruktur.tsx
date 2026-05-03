import { Head, Link } from '@inertiajs/react';
import PublicNavbar from '@/components/public-navbar';
import PublicFooter from '@/components/public-footer';
import {
    Building2,
    GraduationCap,
    HeartPulse,
    Hotel,
    MapPin,
    Palmtree,
    Phone,
    Plane,
    Ship,
} from 'lucide-react';
import { useState } from 'react';

type Infrastruktur = {
    id: number;
    nama: string;
    kategori: string;
    sub_kategori: string | null;
    alamat: string | null;
    latitude: number;
    longitude: number;
    kecamatan_nama: string;
    telepon: string | null;
    website: string | null;
    deskripsi: string | null;
    gambar: string | null;
};

type Props = {
    infrastrukturs: Infrastruktur[];
    counts: Record<string, number>;
    kategori: string;
};

const kategoriConfig: Record<string, { color: string; bgColor: string; icon: React.ReactNode }> = {
    bandara: { color: '#3b82f6', bgColor: 'bg-blue-50', icon: <Plane className="h-6 w-6" /> },
    hotel: { color: '#8b5cf6', bgColor: 'bg-purple-50', icon: <Hotel className="h-6 w-6" /> },
    pariwisata: { color: '#10b981', bgColor: 'bg-emerald-50', icon: <Palmtree className="h-6 w-6" /> },
    pelabuhan: { color: '#0ea5e9', bgColor: 'bg-sky-50', icon: <Ship className="h-6 w-6" /> },
    pendidikan: { color: '#f59e0b', bgColor: 'bg-amber-50', icon: <GraduationCap className="h-6 w-6" /> },
    rumah_sakit: { color: '#ef4444', bgColor: 'bg-red-50', icon: <HeartPulse className="h-6 w-6" /> },
};

export default function Infrastruktur({ infrastrukturs = [], counts = {}, kategori }: Props) {
    const [activeKategori, setActiveKategori] = useState(kategori || 'semua');

    const filteredData = activeKategori === 'semua'
        ? infrastrukturs
        : infrastrukturs.filter((i) => i.kategori === activeKategori);

    const totalCount = Object.values(counts).reduce((a, b) => a + b, 0);

    return (
        <>
            <Head title="Infrastruktur - Potensi Investasi Balikpapan">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=plus-jakarta-sans:400,500,600,700,800"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-slate-50 font-[Plus_Jakarta_Sans]">
                <PublicNavbar activeRoute="/investasi/infrastruktur" />

                <main className="mx-auto max-w-7xl px-4 py-8">
                    {/* Category Tabs */}
                    <div className="mb-8 flex flex-wrap gap-2">
                        <button
                            onClick={() => setActiveKategori('semua')}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeKategori === 'semua'
                                ? 'bg-[#0ea5e9] text-white'
                                : 'bg-white text-slate-600 hover:bg-slate-100'
                                }`}
                        >
                            Semua ({totalCount})
                        </button>
                        {Object.entries(kategoriConfig).map(([key, config]) => (
                            <button
                                key={key}
                                onClick={() => setActiveKategori(key)}
                                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeKategori === key
                                    ? 'text-white'
                                    : 'bg-white text-slate-600 hover:bg-slate-100'
                                    }`}
                                style={activeKategori === key ? { backgroundColor: config.color } : {}}
                            >
                                {config.icon}
                                <span className="capitalize">{key.replace('_', ' ')}</span>
                                <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                                    {counts[key] || 0}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Data Grid */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredData.map((item) => {
                            const config = kategoriConfig[item.kategori] || {
                                color: '#6b7280',
                                bgColor: 'bg-slate-50',
                                icon: <Building2 className="h-6 w-6" />,
                            };

                            return (
                                <div
                                    key={item.id}
                                    className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md`}
                                >
                                    {/* Image */}
                                    {item.gambar ? (
                                        <img
                                            src={`/storage/${item.gambar}`}
                                            alt={item.nama}
                                            className="h-48 w-full object-cover"
                                        />
                                    ) : (
                                        <div
                                            className={`flex h-48 items-center justify-center ${kategoriConfig[item.kategori]?.bgColor || 'bg-slate-100'}`}
                                            style={{ color: kategoriConfig[item.kategori]?.color || '#64748b' }}
                                        >
                                            {kategoriConfig[item.kategori]?.icon || <Building2 className="h-16 w-16" />}
                                        </div>
                                    )}
                                    <div
                                        className={`${config.bgColor} border-b border-slate-100 p-4`}
                                    >
                                        <div className="flex items-start gap-3">
                                            <div
                                                className="flex h-12 w-12 items-center justify-center rounded-xl text-white"
                                                style={{ backgroundColor: config.color }}
                                            >
                                                {config.icon}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-slate-800">{item.nama}</h3>
                                                <p className="text-sm capitalize text-slate-500">
                                                    {item.kategori.replace('_', ' ')}
                                                    {item.sub_kategori && ` • ${item.sub_kategori}`}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <div className="space-y-2 text-sm">
                                            <p className="flex items-center gap-2 text-slate-600">
                                                <MapPin className="h-4 w-4 text-slate-400" />
                                                {item.kecamatan_nama}
                                            </p>
                                            {item.alamat && (
                                                <p className="text-slate-500">{item.alamat}</p>
                                            )}
                                            {item.telepon && (
                                                <p className="flex items-center gap-2 text-slate-600">
                                                    <Phone className="h-4 w-4 text-slate-400" />
                                                    {item.telepon}
                                                </p>
                                            )}
                                        </div>
                                        <Link
                                            href={`/investasi/peta?lat=${item.latitude}&lng=${item.longitude}`}
                                            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#0ea5e9] hover:underline"
                                        >
                                            Lihat di Peta →
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {filteredData.length === 0 && (
                        <div className="py-16 text-center">
                            <Building2 className="mx-auto mb-4 h-16 w-16 text-slate-300" />
                            <p className="text-slate-500">Tidak ada data infrastruktur</p>
                        </div>
                    )}
                </main>

                <PublicFooter />
            </div>
        </>
    );
}
