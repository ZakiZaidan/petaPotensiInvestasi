import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import PublicNavbar from '@/components/public-navbar';
import PublicFooter from '@/components/public-footer';
import {
    Award,
    BarChart3,
    Building2,
    GraduationCap,
    HeartPulse,
    Hotel,
    MapPin,
    Palmtree,
    Plane,
    Ship,
    TrendingUp,
    Users,
    PieChart,
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart as RechartsPieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Area,
    AreaChart,
    LabelList,
} from 'recharts';
import { JSX } from 'react';

type Kecamatan = {
    id: number;
    nama: string;
    populasi: number;
    luas_km2: number;
    latitude: number | null;
    longitude: number | null;
};

type InfraCounts = {
    bandara?: number;
    hotel?: number;
    pariwisata?: number;
    pelabuhan?: number;
    pendidikan?: number;
    rumah_sakit?: number;
};

type Statistik = {
    id: number;
    nama: string;
    nilai: string;
    satuan: string | null;
    ikon: string | null;
    urutan: number;
};

type Summary = {
    total_population: number;
    total_area: number;
    population_density: number;
    total_kecamatan: number;
};

type Props = {
    kecamatans: Kecamatan[];
    infraCounts: InfraCounts;
    statistiks: Statistik[];
    summary: Summary;
};

export default function ProfilDaerah({ kecamatans, infraCounts, statistiks, summary }: Props) {
    // Define labels first
    const categoryLabels: Record<string, string> = {
        bandara: 'Bandara',
        hotel: 'Hotel',
        pariwisata: 'Pariwisata',
        pelabuhan: 'Pelabuhan',
        pendidikan: 'Pendidikan',
        rumah_sakit: 'Rumah Sakit',
    };

    // Colors for charts
    const COLORS = ['#0ea5e9', '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
    const GRADIENT_COLORS = [
        { start: '#0ea5e9', end: '#0284c7' },
        { start: '#06b6d4', end: '#0891b2' },
        { start: '#8b5cf6', end: '#7c3aed' },
        { start: '#10b981', end: '#059669' },
        { start: '#f59e0b', end: '#d97706' },
        { start: '#ef4444', end: '#dc2626' }
    ];

    // Prepare chart data with safe checks
    const populationData = (kecamatans || []).map(kec => ({
        name: kec.nama.replace('Balikpapan ', ''),
        populasi: kec.populasi || 0,
        luas: kec.luas_km2 || 1,
        kepadatan: Math.round((kec.populasi || 0) / (kec.luas_km2 || 1))
    }));

    const infraData = Object.entries(infraCounts || {}).map(([key, value]) => ({
        name: categoryLabels[key] || key,
        value: Number(value) || 0,
        key: key
    })).filter(item => item.value > 0);

    const statistikData = (statistiks || []).map(stat => ({
        name: stat.nama || '',
        value: typeof stat.nilai === 'number' ? stat.nilai : parseFloat(String(stat.nilai || '0').replace(/[^\d.-]/g, '')) || 0,
        displayValue: typeof stat.nilai === 'number' ? stat.nilai.toLocaleString('id-ID') : String(stat.nilai || '0'),
        satuan: stat.satuan || ''
    })).filter(item => item.value > 0).concat([
        {
            name: 'Bandara',
            value: 1,
            displayValue: '1',
            satuan: 'Unit'
        }
    ]);

    const iconMap: Record<string, JSX.Element> = {
        bandara: <Plane className="h-6 w-6" />,
        hotel: <Hotel className="h-6 w-6" />,
        pariwisata: <Palmtree className="h-6 w-6" />,
        pelabuhan: <Ship className="h-6 w-6" />,
        pendidikan: <GraduationCap className="h-6 w-6" />,
        rumah_sakit: <HeartPulse className="h-6 w-6" />,
    };

    return (
        <>
            <Head title="Profil Daerah - Kota Balikpapan">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=plus-jakarta-sans:400,500,600,700,800"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-[Plus_Jakarta_Sans]">
                <PublicNavbar activeRoute="/investasi/profil-daerah" />

                {/* Hero Section */}
                <div className="relative overflow-hidden py-20 text-white">
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: "url('/img/bg profil-daerah.jpg')" }}
                    ></div>
                    {/* Dark Overlay for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/70 to-cyan-900/80"></div>
                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>

                    <div className="container relative mx-auto px-4">
                        <div className="text-center">
                            <h1 className="mb-4 text-5xl font-bold drop-shadow-lg">Kota Balikpapan</h1>
                            <p className="mb-8 text-xl text-blue-100 drop-shadow-md">
                                Kota Minyak yang Berkembang Menjadi Pusat Ekonomi Kalimantan Timur
                            </p>
                            <div className="flex flex-wrap justify-center gap-8">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: 0.2,
                                        scale: { type: 'spring', visualDuration: 0.4, bounce: 0.5 },
                                    }}
                                    className="text-center"
                                >
                                    <div className="mb-2 text-4xl font-bold drop-shadow-lg">{summary.total_population.toLocaleString('id-ID')}</div>
                                    <div className="text-blue-100">Populasi</div>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: 0.4,
                                        scale: { type: 'spring', visualDuration: 0.4, bounce: 0.5 },
                                    }}
                                    className="text-center"
                                >
                                    <div className="mb-2 text-4xl font-bold drop-shadow-lg">{summary.total_area.toLocaleString('id-ID')}</div>
                                    <div className="text-blue-100">km² Luas Wilayah</div>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: 0.6,
                                        scale: { type: 'spring', visualDuration: 0.4, bounce: 0.5 },
                                    }}
                                    className="text-center"
                                >
                                    <div className="mb-2 text-4xl font-bold drop-shadow-lg">{summary.total_kecamatan}</div>
                                    <div className="text-blue-100">Kecamatan</div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-12">
                    {/* Leadership Section */}
                    <section className="mb-12">
                        <div className="mb-8 text-center">
                            <h2 className="mb-2 text-3xl font-bold text-slate-900">Pimpinan Daerah</h2>
                            <p className="text-slate-600">Kepemimpinan Kota Balikpapan dalam mendorong investasi</p>
                        </div>

                        <div className="space-y-8">
                            {/* Walikota Profile */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-xl"
                            >
                                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
                                <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>

                                <div className="relative flex flex-col md:flex-row">
                                    {/* Image Section - Left */}
                                    <div className="md:w-2/5 lg:w-1/3">
                                        <div className="aspect-square md:aspect-auto md:h-full overflow-hidden bg-white/10">
                                            <img
                                                src="/img/upscaleWalikota.webp"
                                                alt="Walikota Balikpapan"
                                                className="h-full w-full object-cover"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                    e.currentTarget.parentElement!.innerHTML = '<div class="flex h-full w-full items-center justify-center text-8xl font-bold text-white/30">W</div>';
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Text Section - Right */}
                                    <div className="md:w-3/5 lg:w-2/3 p-8 text-white">
                                        <div className="mb-2 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur">
                                            Walikota Balikpapan
                                        </div>
                                        <h3 className="mb-2 text-3xl font-bold">H. Rahmad Mas'ud, SE., M.E</h3>
                                        <p className="mb-6 text-sm text-blue-100">Walikota</p>

                                        <div className="space-y-4 rounded-xl bg-white/10 p-5 backdrop-blur">
                                            <p className="leading-relaxed">
                                                Memimpin Kota Balikpapan menuju kota yang modern, berkelanjutan, dan ramah investasi sebagai penyangga Ibu Kota Nusantara.
                                            </p>
                                            <div>
                                                <p className="mb-2 text-sm font-semibold text-blue-100">Fokus Pembangunan:</p>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="rounded-full bg-white/20 px-3 py-1.5 text-sm font-medium">Ekonomi Digital</span>
                                                    <span className="rounded-full bg-white/20 px-3 py-1.5 text-sm font-medium">Smart City</span>
                                                    <span className="rounded-full bg-white/20 px-3 py-1.5 text-sm font-medium">Green Economy</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* DPMPTSP Head Profile */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="group relative overflow-hidden rounded-2xl bg-white shadow-xl"
                            >
                                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 blur-3xl"></div>
                                <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 blur-3xl"></div>

                                <div className="relative flex flex-col md:flex-row">
                                    {/* Image Section - Left */}
                                    <div className="md:w-2/5 lg:w-1/3">
                                        <div className="aspect-square md:aspect-auto md:h-full overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100">
                                            <img
                                                src="/img/upscaleKadis.webp"
                                                alt="Kepala DPMPTSP"
                                                className="h-full w-full object-cover"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                    e.currentTarget.parentElement!.innerHTML = '<div class="flex h-full w-full items-center justify-center text-8xl font-bold text-blue-600/30">D</div>';
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Text Section - Right */}
                                    <div className="md:w-3/5 lg:w-2/3 p-8">
                                        <div className="mb-2 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
                                            Kepala Dinas DPMPTSP Balikpapan
                                        </div>
                                        <h3 className="mb-2 text-3xl font-bold text-slate-900">Hasbullah Helmi, AP. MSi</h3>
                                        <p className="mb-6 text-sm text-slate-600">Kepala Dinas DPMPTSP Balikpapan</p>

                                        <div className="space-y-4 rounded-xl border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-5">
                                            <p className="leading-relaxed text-slate-700">
                                                Memfasilitasi dan mendorong penanaman modal di Balikpapan melalui pelayanan terpadu satu pintu yang efisien dan transparan.
                                            </p>
                                            <div>
                                                <p className="mb-2 text-sm font-semibold text-slate-700">Layanan Unggulan:</p>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="rounded-full bg-blue-200 px-3 py-1.5 text-sm font-medium text-blue-800">Perizinan Online</span>
                                                    <span className="rounded-full bg-blue-200 px-3 py-1.5 text-sm font-medium text-blue-800">Investasi</span>
                                                    <span className="rounded-full bg-blue-200 px-3 py-1.5 text-sm font-medium text-blue-800">PTSP</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* Geographic Information */}
                    <section className="mb-12">
                        <div className="mb-8 text-center">
                            <h2 className="mb-2 text-3xl font-bold text-slate-900">Informasi Geografis</h2>
                            <p className="text-slate-600">Letak dan karakteristik wilayah Kota Balikpapan</p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.1 }}
                                className="rounded-2xl bg-white p-6 shadow-lg"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <h3 className="mb-2 font-bold text-slate-900">Lokasi</h3>
                                <p className="text-sm text-slate-600">
                                    Terletak di pesisir timur Kalimantan, menghadap Selat Makassar
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.2 }}
                                className="rounded-2xl bg-white p-6 shadow-lg"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                                    <Award className="h-6 w-6" />
                                </div>
                                <h3 className="mb-2 font-bold text-slate-900">Luas Wilayah</h3>
                                <p className="text-2xl font-bold text-slate-900">{summary.total_area.toLocaleString('id-ID')}</p>
                                <p className="text-sm text-slate-600">km²</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.3 }}
                                className="rounded-2xl bg-white p-6 shadow-lg"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                    <Users className="h-6 w-6" />
                                </div>
                                <h3 className="mb-2 font-bold text-slate-900">Kepadatan</h3>
                                <p className="text-2xl font-bold text-slate-900">{summary.population_density.toLocaleString('id-ID')}</p>
                                <p className="text-sm text-slate-600">jiwa/km²</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.4 }}
                                className="rounded-2xl bg-white p-6 shadow-lg"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                                    <TrendingUp className="h-6 w-6" />
                                </div>
                                <h3 className="mb-2 font-bold text-slate-900">Status</h3>
                                <p className="text-sm text-slate-600">
                                    Kota Madya dengan pertumbuhan ekonomi tinggi
                                </p>
                            </motion.div>
                        </div>
                    </section>

                    {/* Districts (Kecamatan) */}
                    <section className="mb-12">
                        <div className="mb-8 text-center">
                            <h2 className="mb-2 text-3xl font-bold text-slate-900">Kecamatan</h2>
                            <p className="text-slate-600">Pembagian wilayah administratif Kota Balikpapan</p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {kecamatans.map((kec, index) => (
                                <motion.div
                                    key={kec.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.1,
                                        scale: { type: 'spring', visualDuration: 0.4, bounce: 0.3 },
                                    }}
                                    className="rounded-xl bg-white p-6 shadow-md transition-shadow hover:shadow-lg"
                                >
                                    <h3 className="mb-3 text-lg font-bold text-slate-900">{kec.nama}</h3>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-slate-600">Populasi:</span>
                                            <span className="font-semibold text-slate-900">
                                                {kec.populasi?.toLocaleString('id-ID') || '0'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-600">Luas:</span>
                                            <span className="font-semibold text-slate-900">
                                                {kec.luas_km2 ? Number(kec.luas_km2).toFixed(2) : '-'} km²
                                            </span>
                                        </div>
                                        {kec.luas_km2 && kec.populasi && (
                                            <div className="flex justify-between">
                                                <span className="text-slate-600">Kepadatan:</span>
                                                <span className="font-semibold text-slate-900">
                                                    {(kec.populasi / Number(kec.luas_km2)).toFixed(0)} jiwa/km²
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>


                    {/* Economic Statistics with Charts */}
                    {statistiks.length > 0 && (
                        <section className="mb-12">
                            <div className="mb-8 text-center">
                                <h2 className="mb-2 text-3xl font-bold text-slate-900">Statistik Ekonomi</h2>
                                <p className="text-slate-600">Data ekonomi dan investasi Kota Balikpapan</p>
                            </div>

                            {/* Statistics Cards */}
                            <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {statistiks.map((stat, index) => (
                                    <motion.div
                                        key={stat.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        className="group rounded-2xl bg-gradient-to-br from-white to-slate-50 p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                                    >
                                        <div className="mb-4 flex items-center gap-3">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg group-hover:scale-110 transition-transform">
                                                <TrendingUp className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-slate-900">{stat.nama}</h3>
                                                {stat.satuan && <div className="text-xs text-slate-500">{stat.satuan}</div>}
                                            </div>
                                        </div>
                                        <div className="text-3xl font-bold text-blue-600">{stat.nilai}</div>
                                    </motion.div>
                                ))}
                                
                                {/* Bandara Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: statistiks.length * 0.1 }}
                                    className="group rounded-2xl bg-gradient-to-br from-white to-slate-50 p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                                >
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg group-hover:scale-110 transition-transform">
                                            <Plane className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-slate-900">Bandara</h3>
                                            <div className="text-xs text-slate-500">Unit</div>
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-blue-600">1</div>
                                </motion.div>
                            </div>

                            {/* Statistics Bar Chart */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="rounded-2xl bg-white p-6 shadow-lg"
                            >
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                                        <BarChart3 className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Perbandingan Statistik</h3>
                                        <p className="text-sm text-slate-600">Visualisasi data ekonomi dalam bentuk chart</p>
                                    </div>
                                </div>
                                <div className="h-80">
                                    {statistikData.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={statistikData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                                <XAxis
                                                    dataKey="name"
                                                    tick={{ fontSize: 12, fill: '#1e293b' }}
                                                    angle={-45}
                                                    textAnchor="end"
                                                    height={80}
                                                />
                                                <YAxis tick={{ fontSize: 12, fill: '#1e293b' }} />
                                                <Tooltip
                                                    formatter={(value, name) => [
                                                        statistikData.find(s => s.value === value)?.displayValue || value,
                                                        name
                                                    ]}
                                                    labelStyle={{ color: '#1e293b' }}
                                                    contentStyle={{
                                                        backgroundColor: 'white',
                                                        border: '1px solid #e2e8f0',
                                                        borderRadius: '8px',
                                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                                    }}
                                                />
                                                <Bar
                                                    dataKey="value"
                                                    fill="url(#colorGradient)"
                                                    radius={[4, 4, 0, 0]}
                                                >
                                                    <LabelList
                                                        dataKey="displayValue"
                                                        position="top"
                                                        style={{
                                                            fill: '#1e293b',
                                                            fontSize: '12px',
                                                            fontWeight: '600'
                                                        }}
                                                    />
                                                </Bar>
                                                <defs>
                                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.9} />
                                                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0.7} />
                                                    </linearGradient>
                                                </defs>
                                            </BarChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-slate-500">
                                            <div className="text-center">
                                                <BarChart3 className="mx-auto mb-4 h-16 w-16 text-slate-300" />
                                                <p>Belum ada data statistik</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </section>
                    )}

                    {/* Population & Infrastructure Charts */}
                    <section className="mb-12">
                        <div className="mb-8 text-center">
                            <h2 className="mb-2 text-3xl font-bold text-slate-900">Analisis Demografis & Infrastruktur</h2>
                            <p className="text-slate-600">Visualisasi data populasi dan infrastruktur per kecamatan</p>
                        </div>

                        <div className="grid gap-8 lg:grid-cols-2">
                            {/* Population Chart */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="rounded-2xl bg-white p-6 shadow-lg"
                            >
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 text-white">
                                        <Users className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Populasi per Kecamatan</h3>
                                        <p className="text-sm text-slate-600">Distribusi penduduk di setiap kecamatan</p>
                                    </div>
                                </div>
                                <div className="h-80">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={populationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                            <XAxis
                                                dataKey="name"
                                                tick={{ fontSize: 12, fill: '#1e293b' }}
                                                angle={-45}
                                                textAnchor="end"
                                                height={80}
                                            />
                                            <YAxis tick={{ fontSize: 12, fill: '#1e293b' }} />
                                            <Tooltip
                                                formatter={(value, name) => [
                                                    typeof value === 'number' ? value.toLocaleString('id-ID') : value,
                                                    name === 'populasi' ? 'Populasi' : name === 'kepadatan' ? 'Kepadatan (jiwa/km²)' : name
                                                ]}
                                                labelStyle={{ color: '#1e293b' }}
                                                contentStyle={{
                                                    backgroundColor: 'white',
                                                    border: '1px solid #e2e8f0',
                                                    borderRadius: '8px',
                                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                                }}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="populasi"
                                                stroke="#10b981"
                                                fill="url(#populationGradient)"
                                                strokeWidth={2}
                                            >
                                                <LabelList
                                                    dataKey="populasi"
                                                    position="top"
                                                    formatter={(value: any) => typeof value === 'number' ? value.toLocaleString('id-ID') : String(value)}
                                                    style={{
                                                        fill: '#1e293b',
                                                        fontSize: '10px',
                                                        fontWeight: '600'
                                                    }}
                                                />
                                            </Area>
                                            <defs>
                                                <linearGradient id="populationGradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                                                </linearGradient>
                                            </defs>
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </motion.div>

                            {/* Infrastructure Pie Chart */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="rounded-2xl bg-white p-6 shadow-lg"
                            >
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-500 text-white">
                                        <PieChart className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Distribusi Infrastruktur</h3>
                                        <p className="text-sm text-slate-600">Komposisi fasilitas publik dan infrastruktur</p>
                                    </div>
                                </div>
                                <div className="h-80">
                                    {infraData.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <RechartsPieChart>
                                                <Pie
                                                    data={infraData}
                                                    cx="50%"
                                                    cy="50%"
                                                    labelLine={false}
                                                    label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                                                    outerRadius={80}
                                                    fill="#8884d8"
                                                    dataKey="value"
                                                >
                                                    {infraData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <Tooltip
                                                    formatter={(value, name) => [value, name]}
                                                    contentStyle={{
                                                        backgroundColor: 'white',
                                                        border: '1px solid #e2e8f0',
                                                        borderRadius: '8px',
                                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                                    }}
                                                />
                                                <Legend />
                                            </RechartsPieChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-slate-500">
                                            <div className="text-center">
                                                <PieChart className="mx-auto mb-4 h-16 w-16 text-slate-300" />
                                                <p>Belum ada data infrastruktur</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                        {/* Population Density Comparison */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="mt-8 rounded-2xl bg-white p-6 shadow-lg"
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                                    <BarChart3 className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Kepadatan Penduduk</h3>
                                    <p className="text-sm text-slate-600">Perbandingan kepadatan penduduk per kecamatan (jiwa/km²)</p>
                                </div>
                            </div>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={populationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                        <XAxis
                                            dataKey="name"
                                            tick={{ fontSize: 12, fill: '#1e293b' }}
                                            angle={-45}
                                            textAnchor="end"
                                            height={80}
                                        />
                                        <YAxis tick={{ fontSize: 12, fill: '#1e293b' }} />
                                        <Tooltip
                                            formatter={(value) => [
                                                `${value} jiwa/km²`,
                                                'Kepadatan Penduduk'
                                            ]}
                                            labelStyle={{ color: '#1e293b' }}
                                            contentStyle={{
                                                backgroundColor: 'white',
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '8px',
                                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                            }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="kepadatan"
                                            stroke="#8b5cf6"
                                            strokeWidth={3}
                                            dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
                                            activeDot={{ r: 8, stroke: '#8b5cf6', strokeWidth: 2 }}
                                        >
                                            <LabelList
                                                dataKey="kepadatan"
                                                position="top"
                                                formatter={(value: any) => `${value}`}
                                                style={{
                                                    fill: '#1e293b',
                                                    fontSize: '10px',
                                                    fontWeight: '600'
                                                }}
                                            />
                                        </Line>
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>
                    </section>

                    {/* Investment Potential */}
                    <section className="mb-12">
                        <div className="mb-8 text-center">
                            <h2 className="mb-2 text-3xl font-bold text-slate-900">Potensi Investasi</h2>
                            <p className="text-slate-600">Keunggulan dan peluang investasi di Kota Balikpapan</p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-8 text-white shadow-xl"
                            >
                                <h3 className="mb-4 text-2xl font-bold">Keunggulan Lokasi</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                                            ✓
                                        </div>
                                        <span>Pelabuhan laut strategis di Selat Makassar</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                                            ✓
                                        </div>
                                        <span>Bandara internasional Sultan Aji Muhammad Sulaiman</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                                            ✓
                                        </div>
                                        <span>Pusat ekonomi dan perdagangan Kalimantan Timur</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                                            ✓
                                        </div>
                                        <span>Infrastruktur modern dan terus berkembang</span>
                                    </li>
                                </ul>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="rounded-2xl bg-white p-8 shadow-xl"
                            >
                                <h3 className="mb-4 text-2xl font-bold text-slate-900">Sektor Prioritas</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <Building2 className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
                                        <div>
                                            <div className="font-semibold text-slate-900">Pariwisata</div>
                                            <div className="text-sm text-slate-600">Pantai, resort, dan wisata alam</div>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Building2 className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
                                        <div>
                                            <div className="font-semibold text-slate-900">Perdagangan & Jasa</div>
                                            <div className="text-sm text-slate-600">Retail, hotel, dan restoran</div>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Building2 className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
                                        <div>
                                            <div className="font-semibold text-slate-900">Industri</div>
                                            <div className="text-sm text-slate-600">Manufaktur dan pengolahan</div>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Building2 className="mt-1 h-5 w-5 flex-shrink-0 text-blue-600" />
                                        <div>
                                            <div className="font-semibold text-slate-900">Properti</div>
                                            <div className="text-sm text-slate-600">Perumahan dan komersial</div>
                                        </div>
                                    </li>
                                </ul>
                            </motion.div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                scale: { type: 'spring', visualDuration: 0.5, bounce: 0.3 },
                            }}
                            className="rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-12 text-white shadow-2xl"
                        >
                            <h2 className="mb-4 text-3xl font-bold">Tertarik Berinvestasi di Balikpapan?</h2>
                            <p className="mb-8 text-lg text-blue-100">
                                Jelajahi peluang investasi dan infrastruktur yang tersedia
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link
                                    href="/investasi/peluang"
                                    className="rounded-xl bg-white px-8 py-3 font-semibold text-blue-600 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                                >
                                    Lihat Peluang Investasi
                                </Link>
                                <Link
                                    href="/investasi/peta"
                                    className="rounded-xl border-2 border-white px-8 py-3 font-semibold text-white transition-all hover:bg-white hover:text-blue-600"
                                >
                                    Jelajahi Peta Interaktif
                                </Link>
                            </div>
                        </motion.div>
                    </section>
                </div>

                <PublicFooter />
            </div>
        </>
    );
}
