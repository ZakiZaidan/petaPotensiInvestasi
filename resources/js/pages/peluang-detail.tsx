import { Head, Link } from '@inertiajs/react';
import PublicNavbar from '@/components/public-navbar';
import PublicFooter from '@/components/public-footer';
import { useTranslation } from '@/contexts/TranslationContext';
import {
    MapPin,
    Calendar,
    TrendingUp,
    DollarSign,
    Clock,
    FileText,
    Download,
    ArrowLeft,
    Building2,
} from 'lucide-react';

type Peluang = {
    id: number;
    judul: string;
    kbu: string | null;
    tahun: number | null;
    sektor: string;
    deskripsi: string;
    deskripsi_lengkap: string | null;
    nilai_investasi: number | null;
    irr: number | null;
    npv: number | null;
    payback_period: number | null;
    luas_lahan: number | null;
    lokasi: string;
    latitude: number | null;
    longitude: number | null;
    kecamatan_nama: string | null;
    status: string;
    gambar: string | null;
    dokumentasi: string[] | null;
};

type Props = {
    peluang: Peluang;
};

function formatRupiah(num: number): string {
    if (num >= 1_000_000_000_000) {
        return `Rp ${(num / 1_000_000_000_000).toFixed(1)} Triliun`;
    } else if (num >= 1_000_000_000) {
        return `Rp ${(num / 1_000_000_000).toFixed(0)} Miliar`;
    }
    return `Rp ${num.toLocaleString('id-ID')}`;
}

export default function PeluangDetail({ peluang }: Props) {
    const { t } = useTranslation();

    const resumeItems = [
        {
            label: 'KBU',
            value: peluang.kbu || '-',
            icon: <Building2 className="h-5 w-5" />,
            color: '#0ea5e9',
        },
        {
            label: 'Tahun',
            value: peluang.tahun || '-',
            icon: <Calendar className="h-5 w-5" />,
            color: '#10b981',
        },
        {
            label: 'Nilai Investasi',
            value: peluang.nilai_investasi ? formatRupiah(peluang.nilai_investasi) : '-',
            icon: <DollarSign className="h-5 w-5" />,
            color: '#f59e0b',
        },
        {
            label: 'IRR',
            value: peluang.irr ? `${peluang.irr}%` : '-',
            icon: <TrendingUp className="h-5 w-5" />,
            color: '#8b5cf6',
        },
        {
            label: 'NPV',
            value: peluang.npv ? formatRupiah(peluang.npv) : '-',
            icon: <DollarSign className="h-5 w-5" />,
            color: '#ec4899',
        },
        {
            label: 'Payback Period',
            value: peluang.payback_period ? `${peluang.payback_period} tahun` : '-',
            icon: <Clock className="h-5 w-5" />,
            color: '#06b6d4',
        },
        {
            label: 'Longitude',
            value: peluang.longitude || '-',
            icon: <MapPin className="h-5 w-5" />,
            color: '#14b8a6',
        },
        {
            label: 'Latitude',
            value: peluang.latitude || '-',
            icon: <MapPin className="h-5 w-5" />,
            color: '#14b8a6',
        },
        {
            label: 'Lokasi',
            value: `${peluang.lokasi}, ${peluang.kecamatan_nama || 'Balikpapan'}`,
            icon: <MapPin className="h-5 w-5" />,
            color: '#0ea5e9',
            fullWidth: true,
        },
    ];

    return (
        <>
            <Head title={`${peluang.judul} - Peluang Investasi Balikpapan`}>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=plus-jakarta-sans:400,500,600,700,800"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-slate-50 font-[Plus_Jakarta_Sans]">
                <PublicNavbar activeRoute="/investasi/peluang" />

                {/* Hero Section with Background Image */}
                <div className="relative h-[400px] overflow-hidden">
                    {peluang.gambar ? (
                        <img
                            src={`/storage/${peluang.gambar}`}
                            alt={peluang.judul}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="h-full w-full bg-gradient-to-br from-[#0c4a6e] to-[#0369a1]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

                    <div className="absolute inset-0 flex items-end">
                        <div className="mx-auto w-full max-w-7xl px-4 pb-12">
                            <Link
                                href="/investasi/peluang"
                                className="mb-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Kembali ke Peluang Investasi
                            </Link>
                            <h1 className="text-4xl font-bold text-white drop-shadow-lg md:text-5xl">
                                {peluang.judul}
                            </h1>
                        </div>
                    </div>
                </div>

                <main className="mx-auto max-w-7xl px-4 py-12">
                    {/* Resume Section */}
                    <section className="mb-12">
                        <div className="mb-6 text-center">
                            <Link
                                href="/investasi/peluang"
                                className="inline-block text-sm font-medium text-[#0ea5e9] hover:underline"
                            >
                                kembali ke Peluang Investasi
                            </Link>
                        </div>

                        <div className="mb-6 flex items-center justify-center">
                            <div className="flex items-center gap-4">
                                <div className="h-px flex-1 bg-[#0ea5e9]" style={{ width: '60px' }} />
                                <h2 className="text-2xl font-bold text-[#0ea5e9]">RESUME</h2>
                                <div className="h-px flex-1 bg-[#0ea5e9]" style={{ width: '60px' }} />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {resumeItems.map((item, index) => (
                                <div
                                    key={index}
                                    className={`rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${item.fullWidth ? 'sm:col-span-2 lg:col-span-3' : ''
                                        }`}
                                    style={{ borderTopColor: item.color, borderTopWidth: '3px' }}
                                >
                                    <div className="mb-2 flex items-center gap-2">
                                        <div
                                            className="flex h-10 w-10 items-center justify-center rounded-lg"
                                            style={{ backgroundColor: `${item.color}20`, color: item.color }}
                                        >
                                            {item.icon}
                                        </div>
                                        <h3 className="font-semibold text-slate-900">{item.label}</h3>
                                    </div>
                                    <p className="text-lg font-bold text-slate-900">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Description Section */}
                    <section className="mb-12">
                        <div className="mb-6 flex items-center justify-center">
                            <div className="flex items-center gap-4">
                                <div className="h-px flex-1 bg-[#0ea5e9]" style={{ width: '60px' }} />
                                <h2 className="text-2xl font-bold text-[#0ea5e9]">DESKRIPSI</h2>
                                <div className="h-px flex-1 bg-[#0ea5e9]" style={{ width: '60px' }} />
                            </div>
                        </div>

                        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
                            <div className="prose max-w-none">
                                <p className="whitespace-pre-line text-slate-900 leading-relaxed">
                                    {peluang.deskripsi_lengkap || peluang.deskripsi}
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Map Section */}
                    {peluang.latitude && peluang.longitude && (
                        <section className="mb-12">
                            <div className="mb-6 flex items-center justify-center">
                                <div className="flex items-center gap-4">
                                    <div className="h-px flex-1 bg-[#0ea5e9]" style={{ width: '60px' }} />
                                    <h2 className="text-2xl font-bold text-[#0ea5e9]">PETA LOKASI</h2>
                                    <div className="h-px flex-1 bg-[#0ea5e9]" style={{ width: '60px' }} />
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-lg border border-slate-200 shadow-sm">
                                <iframe
                                    src={`https://www.google.com/maps?q=${peluang.latitude},${peluang.longitude}&hl=id&z=14&output=embed`}
                                    width="100%"
                                    height="450"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </section>
                    )}

                    {/* Documentation Section */}
                    {peluang.dokumentasi && peluang.dokumentasi.length > 0 && (
                        <section className="mb-12">
                            <div className="mb-6 flex items-center justify-center">
                                <div className="flex items-center gap-4">
                                    <div className="h-px flex-1 bg-[#0ea5e9]" style={{ width: '60px' }} />
                                    <h2 className="text-2xl font-bold text-[#0ea5e9]">DOKUMENTASI</h2>
                                    <div className="h-px flex-1 bg-[#0ea5e9]" style={{ width: '60px' }} />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {peluang.dokumentasi.map((doc, index) => (
                                    <div
                                        key={index}
                                        className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                                    >
                                        {doc.endsWith('.pdf') ? (
                                            <div className="flex h-48 items-center justify-center bg-slate-100">
                                                <FileText className="h-16 w-16 text-slate-400" />
                                            </div>
                                        ) : (
                                            <img
                                                src={`/storage/${doc}`}
                                                alt={`Dokumentasi ${index + 1}`}
                                                className="h-48 w-full object-cover"
                                            />
                                        )}
                                        <div className="p-4">
                                            <a
                                                href={`/storage/${doc}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm font-medium text-[#0ea5e9] hover:underline"
                                            >
                                                <Download className="h-4 w-4" />
                                                Download Dokumen {index + 1}
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </main>

                <PublicFooter />
            </div>
        </>
    );
}
