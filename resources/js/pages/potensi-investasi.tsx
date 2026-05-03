import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import PublicNavbar from '@/components/public-navbar';
import PublicFooter from '@/components/public-footer';
import { useTranslation } from '@/contexts/TranslationContext';
import {
    Building2,
    GraduationCap,
    HeartPulse,
    Hotel,
    Map,
    MapPin,
    Palmtree,
    Plane,
    Ship,
    TrendingUp,
    Globe,
    ChevronRight,
    FileText,
    Users,
    ArrowRight,
} from 'lucide-react';

type StatistikItem = {
    id: number;
    nama: string;
    nilai: string;
    satuan: string;
    ikon: string;
};

type PeluangInvestasi = {
    id: number;
    judul: string;
    sektor: string;
    deskripsi: string;
    nilai_investasi: number;
    lokasi: string;
    gambar: string | null;
};

type Props = {
    statistiks: StatistikItem[];
    peluangs: PeluangInvestasi[];
};

const iconMap: Record<string, React.ReactNode> = {
    'trending-up': <TrendingUp className="h-8 w-8" />,
    building: <Building2 className="h-8 w-8" />,
    'heart-pulse': <HeartPulse className="h-8 w-8" />,
    map: <Map className="h-8 w-8" />,
    palmtree: <Palmtree className="h-8 w-8" />,
    'graduation-cap': <GraduationCap className="h-8 w-8" />,
};

const sektorColors: Record<string, string> = {
    pariwisata: 'bg-emerald-500',
    industri: 'bg-blue-600',
    perdagangan: 'bg-amber-500',
    jasa: 'bg-purple-500',
    properti: 'bg-rose-500',
    infrastruktur: 'bg-cyan-600',
};

function formatRupiah(num: number): string {
    if (num >= 1_000_000_000_000) {
        return `Rp ${(num / 1_000_000_000_000).toFixed(1)} T`;
    } else if (num >= 1_000_000_000) {
        return `Rp ${(num / 1_000_000_000).toFixed(0)} M`;
    }
    return `Rp ${num.toLocaleString('id-ID')}`;
}

export default function PotensiInvestasi({ statistiks = [], peluangs = [] }: Props) {
    const { t } = useTranslation();
    return (
        <>
            <Head title="Peta Potensi Investasi Balikpapan">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=plus-jakarta-sans:400,500,600,700,800"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-[Plus_Jakarta_Sans]">
                <PublicNavbar activeRoute="/investasi" />

                {/* Hero Section */}
                <section className="relative overflow-hidden py-20 text-white">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src="/img/header.webp"
                            alt="Background Balikpapan"
                            className="h-full w-full object-cover"
                        />
                        {/* Overlay gelap untuk keterbacaan teks */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#0c4a6e]/90 via-[#075985]/85 to-[#0369a1]/90"></div>
                    </div>
                    <div className="absolute inset-0 bg-[url('/images/pattern-grid.svg')] opacity-10"></div>
                    <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#0ea5e9]/20 blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#0284c7]/20 blur-3xl"></div>

                    <div className="relative mx-auto max-w-7xl px-4">
                        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, delay: 0.2 }}
                                    className="mb-4 inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur"
                                >
                                    <MapPin className="mr-2 h-4 w-4 text-[#38bdf8]" />
                                    Gerbang Ibu Kota Nusantara
                                </motion.div>
                                <h2 className="mb-6 text-4xl font-extrabold leading-tight lg:text-5xl">
                                    Investasi di{' '}
                                    <span className="bg-gradient-to-r from-[#38bdf8] to-[#7dd3fc] bg-clip-text text-transparent">
                                        Balikpapan
                                    </span>
                                </h2>
                                <p className="mb-8 text-lg leading-relaxed text-slate-200">
                                    Kota Balikpapan sebagai penyangga Ibu Kota Nusantara (IKN)
                                    menawarkan berbagai peluang investasi strategis dengan
                                    infrastruktur lengkap dan dukungan regulasi yang kondusif.
                                </p>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.4 }}
                                    className="flex flex-wrap gap-4"
                                >
                                    <Link
                                        href="/investasi/peta"
                                        className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#0369a1] shadow-lg transition-transform hover:scale-105"
                                    >
                                        <Map className="h-5 w-5" />
                                        Jelajahi Peta
                                    </Link>
                                    <Link
                                        href="/investasi/peluang"
                                        className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition-colors hover:bg-white/20"
                                    >
                                        Lihat Peluang
                                        <ArrowRight className="h-5 w-5" />
                                    </Link>
                                </motion.div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="relative hidden lg:block"
                            >
                                <div className="aspect-video rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-1 backdrop-blur">
                                    <div className="flex h-full items-center justify-center rounded-xl bg-slate-900/50 overflow-hidden relative">
                                        {/* Animated Globe with 3D effect */}
                                        <motion.div
                                            className="relative"
                                            animate={{
                                                y: [0, -20, 0],
                                                rotateY: [0, 360],
                                            }}
                                            transition={{
                                                y: {
                                                    duration: 3,
                                                    repeat: Infinity,
                                                    ease: "easeInOut"
                                                },
                                                rotateY: {
                                                    duration: 8,
                                                    repeat: Infinity,
                                                    ease: "linear"
                                                }
                                            }}
                                            style={{
                                                transformStyle: "preserve-3d",
                                            }}
                                            whileHover={{
                                                scale: 1.1,
                                                rotateX: 15,
                                            }}
                                        >
                                            {/* Glow effect behind globe */}
                                            <motion.div
                                                className="absolute inset-0 rounded-full bg-[#38bdf8] blur-3xl opacity-50"
                                                animate={{
                                                    scale: [1, 1.2, 1],
                                                    opacity: [0.3, 0.6, 0.3],
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                    ease: "easeInOut"
                                                }}
                                            />

                                            {/* 3D Globe Icon with layers */}
                                            <div className="relative" style={{ perspective: "1000px" }}>
                                                {/* Shadow layers for 3D depth */}
                                                <Globe
                                                    className="h-24 w-24 text-[#0284c7] absolute blur-sm opacity-40"
                                                    style={{
                                                        transform: "translateZ(-20px) translateY(8px) translateX(8px)",
                                                    }}
                                                />
                                                <Globe
                                                    className="h-24 w-24 text-[#0ea5e9] absolute blur-[2px] opacity-60"
                                                    style={{
                                                        transform: "translateZ(-10px) translateY(4px) translateX(4px)",
                                                    }}
                                                />
                                                {/* Main Globe with gradient effect */}
                                                <Globe
                                                    className="h-24 w-24 relative z-10"
                                                    style={{
                                                        filter: "drop-shadow(0 10px 30px rgba(56, 189, 248, 0.6)) drop-shadow(0 0 20px rgba(56, 189, 248, 0.4))",
                                                        color: "#38bdf8",
                                                        transform: "translateZ(0px)",
                                                    }}
                                                />
                                                {/* Highlight layer */}
                                                <Globe
                                                    className="h-24 w-24 text-[#7dd3fc] absolute top-0 left-0 opacity-30 blur-[1px]"
                                                    style={{
                                                        transform: "translateZ(5px) translateY(-2px) translateX(-2px)",
                                                    }}
                                                />
                                            </div>

                                            {/* Orbiting particles */}
                                            {[...Array(3)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    className="absolute top-1/2 left-1/2 w-2 h-2 bg-[#7dd3fc] rounded-full"
                                                    animate={{
                                                        rotate: 360,
                                                    }}
                                                    transition={{
                                                        duration: 3 + i,
                                                        repeat: Infinity,
                                                        ease: "linear",
                                                        delay: i * 0.5,
                                                    }}
                                                    style={{
                                                        transformOrigin: `${30 + i * 15}px 0px`,
                                                    }}
                                                />
                                            ))}
                                        </motion.div>

                                        {/* Text below */}
                                        <motion.p
                                            className="absolute bottom-8 text-slate-300 font-medium"
                                            animate={{
                                                opacity: [0.5, 1, 0.5],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                        >
                                            Peta Interaktif
                                        </motion.p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Statistik Section */}
                <section className="py-16">
                    <div className="mx-auto max-w-7xl px-4">
                        <div className="mb-10 text-center">
                            <h3 className="mb-2 text-3xl font-bold text-slate-800">
                                Data Investasi Balikpapan
                            </h3>
                            <p className="text-slate-500">
                                Statistik dan potensi investasi terkini
                            </p>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {statistiks.map((stat, index) => (
                                <motion.div
                                    key={stat.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.1,
                                        scale: { type: 'spring', visualDuration: 0.4, bounce: 0.3 },
                                    }}
                                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#0ea5e9]/30 hover:shadow-lg hover:shadow-[#0ea5e9]/10"
                                >
                                    <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-[#0ea5e9]/10 to-transparent transition-transform group-hover:scale-150"></div>
                                    <div className="relative">
                                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] text-white">
                                            {iconMap[stat.ikon] || <TrendingUp className="h-8 w-8" />}
                                        </div>
                                        <p className="text-sm font-medium text-slate-500">
                                            {stat.nama}
                                        </p>
                                        <p className="mt-1 text-3xl font-bold text-slate-800">
                                            {stat.nilai}
                                            {stat.satuan && (
                                                <span className="ml-2 text-lg font-normal text-slate-400">
                                                    {stat.satuan}
                                                </span>
                                            )}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Quick Access Buttons */}
                <section className="bg-slate-100 py-16">
                    <div className="mx-auto max-w-7xl px-4">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                { name: 'Profil Daerah', icon: <Users className="h-8 w-8" />, href: '/investasi/profil', color: 'from-blue-500 to-blue-600' },
                                { name: 'Peluang Investasi', icon: <TrendingUp className="h-8 w-8" />, href: '/investasi/peluang', color: 'from-emerald-500 to-emerald-600' },
                                { name: 'Infrastruktur', icon: <Building2 className="h-8 w-8" />, href: '/investasi/infrastruktur', color: 'from-amber-500 to-amber-600' },
                                { name: 'Regulasi', icon: <FileText className="h-8 w-8" />, href: '/investasi/regulasi', color: 'from-rose-500 to-rose-600' },
                            ].map((item, index) => (
                                <motion.div
                                    key={item.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                >
                                    <Link
                                        href={item.href}
                                        className={`group flex items-center gap-4 rounded-2xl bg-gradient-to-br ${item.color} p-6 text-white shadow-lg transition-transform hover:scale-105`}
                                    >
                                        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/20">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <p className="text-lg font-bold">{item.name}</p>
                                            <p className="flex items-center gap-1 text-sm text-white/80">
                                                Selengkapnya
                                                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                            </p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Infrastruktur Icons */}
                <section className="py-16">
                    <div className="mx-auto max-w-7xl px-4">
                        <div className="mb-10 text-center">
                            <h3 className="mb-2 text-3xl font-bold text-slate-800">
                                Infrastruktur Pendukung
                            </h3>
                            <p className="text-slate-500">
                                Fasilitas lengkap untuk mendukung investasi Anda
                            </p>
                        </div>
                        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
                            {[
                                { name: 'Bandara', icon: <Plane className="h-8 w-8" />, count: 1 },
                                { name: 'Hotel', icon: <Hotel className="h-8 w-8" />, count: 127 },
                                { name: 'Pariwisata', icon: <Palmtree className="h-8 w-8" />, count: 45 },
                                { name: 'Pelabuhan', icon: <Ship className="h-8 w-8" />, count: 2 },
                                { name: 'Pendidikan', icon: <GraduationCap className="h-8 w-8" />, count: 312 },
                                { name: 'Rumah Sakit', icon: <HeartPulse className="h-8 w-8" />, count: 23 },
                            ].map((item, index) => (
                                <motion.div
                                    key={item.name}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.1,
                                        scale: { type: 'spring', visualDuration: 0.4, bounce: 0.5 },
                                    }}
                                >
                                    <Link
                                        href={`/investasi/infrastruktur?kategori=${item.name.toLowerCase()}`}
                                        className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center transition-all hover:border-[#0ea5e9] hover:shadow-lg"
                                    >
                                        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-[#0369a1] transition-colors group-hover:bg-[#0ea5e9] group-hover:text-white">
                                            {item.icon}
                                        </div>
                                        <p className="font-semibold text-slate-800">{item.name}</p>
                                        <p className="text-2xl font-bold text-[#0ea5e9]">{item.count}</p>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Peluang Investasi */}
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl px-4">
                        <div className="mb-10 flex items-center justify-between">
                            <div>
                                <h3 className="mb-2 text-3xl font-bold text-slate-800">
                                    Peluang Investasi
                                </h3>
                                <p className="text-slate-500">
                                    Proyek investasi yang tersedia di Balikpapan
                                </p>
                            </div>
                            <Link
                                href="/investasi/peluang"
                                className="hidden items-center gap-2 rounded-lg border border-[#0ea5e9] px-4 py-2 font-medium text-[#0ea5e9] transition-colors hover:bg-[#0ea5e9] hover:text-white sm:flex"
                            >
                                Lihat Semua
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {peluangs.slice(0, 3).map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.15 }}
                                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg"
                                >
                                    <div className="relative aspect-video bg-gradient-to-br from-slate-200 to-slate-300">
                                        {item.gambar ? (
                                            <img
                                                src={`/storage/${item.gambar}`}
                                                alt={item.judul}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <Building2 className="h-16 w-16 text-slate-400" />
                                            </div>
                                        )}
                                        <span
                                            className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-medium text-white ${sektorColors[item.sektor] || 'bg-slate-500'}`}
                                        >
                                            {item.sektor.charAt(0).toUpperCase() + item.sektor.slice(1)}
                                        </span>
                                    </div>
                                    <div className="p-6">
                                        <h4 className="mb-2 text-lg font-bold text-slate-800 group-hover:text-[#0ea5e9]">
                                            {item.judul}
                                        </h4>
                                        <p className="mb-4 line-clamp-2 text-sm text-slate-500">
                                            {item.deskripsi}
                                        </p>
                                        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                                            <div>
                                                <p className="text-xs text-slate-400">Nilai Investasi</p>
                                                <p className="font-bold text-[#0ea5e9]">
                                                    {formatRupiah(item.nilai_investasi)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1 text-sm text-slate-500">
                                                <MapPin className="h-4 w-4" />
                                                {item.lokasi}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <PublicFooter />
            </div>
        </>
    );
}
