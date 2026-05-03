import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Building2,
    Filter,
    GraduationCap,
    HeartPulse,
    Hotel,
    Layers,
    List,
    Map,
    MapPin,
    Palmtree,
    Plane,
    Ship,
    Sliders,
} from 'lucide-react';
import { useEffect, useRef, useState, useMemo } from 'react';
import MapStatisticsPanel from '@/components/MapStatisticsPanel';
import MapSearchBar from '@/components/MapSearchBar';
import MapControls from '@/components/MapControls';

// Import Leaflet CSS
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';

type Lokasi = {
    id: number;
    nama: string;
    kategori: string;
    sub_kategori: string | null;
    alamat: string | null;
    latitude: number;
    longitude: number;
    kecamatan_nama: string;
};

type Peluang = {
    id: number;
    judul: string;
    sektor: string;
    latitude: number;
    longitude: number;
    nilai_investasi: number;
    lokasi: string;
};

type Kecamatan = {
    id: number;
    nama: string;
    latitude: number;
    longitude: number;
    populasi?: number;
};

type Props = {
    lokasis: Lokasi[];
    peluangs: Peluang[];
    kecamatans: Kecamatan[];
};

const kategoriIcons: Record<string, { color: string; icon: string }> = {
    bandara: { color: '#3b82f6', icon: '✈️' },
    hotel: { color: '#8b5cf6', icon: '🏨' },
    pariwisata: { color: '#10b981', icon: '🌴' },
    pelabuhan: { color: '#0ea5e9', icon: '🚢' },
    pendidikan: { color: '#f59e0b', icon: '🎓' },
    rumah_sakit: { color: '#ef4444', icon: '🏥' },
};

const kategoriIconComponents: Record<string, React.ReactNode> = {
    bandara: <Plane className="h-5 w-5" />,
    hotel: <Hotel className="h-5 w-5" />,
    pariwisata: <Palmtree className="h-5 w-5" />,
    pelabuhan: <Ship className="h-5 w-5" />,
    pendidikan: <GraduationCap className="h-5 w-5" />,
    rumah_sakit: <HeartPulse className="h-5 w-5" />,
};

export default function PetaInteraktif({ lokasis = [], peluangs = [], kecamatans = [] }: Props) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<L.Map | null>(null);
    const markersLayerRef = useRef<any>(null);
    const investmentLayerRef = useRef<any>(null);

    // State
    const [selectedKategori, setSelectedKategori] = useState<string[]>([]);
    const [selectedKecamatan, setSelectedKecamatan] = useState<string | null>(null);
    const [selectedSektor, setSelectedSektor] = useState<string[]>([]);
    const [investmentRange, setInvestmentRange] = useState<[number, number]>([0, 100000000000]);
    const [showSidebar, setShowSidebar] = useState(true);
    const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
    const [showInfraLayer, setShowInfraLayer] = useState(true);
    const [showInvestmentLayer, setShowInvestmentLayer] = useState(true);
    const [showStatistics, setShowStatistics] = useState(true);
    const [isFullscreen, setIsFullscreen] = useState(false);

    // Filtered data with useMemo to prevent re-creation on every render
    // Using stable dependencies to ensure proper memoization
    const selectedKategoriStr = [...selectedKategori].sort().join(',');
    const selectedSektorStr = [...selectedSektor].sort().join(',');

    const filteredLokasis = useMemo(() => {
        return lokasis.filter((l) => {
            const kategoriMatch = selectedKategori.length === 0 || selectedKategori.includes(l.kategori);
            const kecamatanMatch = !selectedKecamatan || l.kecamatan_nama === selectedKecamatan;
            return kategoriMatch && kecamatanMatch;
        });
    }, [lokasis, selectedKategoriStr, selectedKecamatan]);

    const filteredPeluangs = useMemo(() => {
        const [minInvestment, maxInvestment] = investmentRange;
        return peluangs.filter((p) => {
            const sektorMatch = selectedSektor.length === 0 || selectedSektor.includes(p.sektor);
            const rangeMatch = p.nilai_investasi >= minInvestment && p.nilai_investasi <= maxInvestment;
            return sektorMatch && rangeMatch;
        });
    }, [peluangs, selectedSektorStr, investmentRange[0], investmentRange[1]]);

    // Calculate statistics with useMemo
    const mapStatistics = useMemo(() => {
        const byKategori: Record<string, number> = {};
        const bySektor: Record<string, number> = {};

        filteredLokasis.forEach(l => {
            byKategori[l.kategori] = (byKategori[l.kategori] || 0) + 1;
        });

        filteredPeluangs.forEach(p => {
            bySektor[p.sektor] = (bySektor[p.sektor] || 0) + 1;
        });

        const totalInvestasi = filteredPeluangs.reduce((sum, p) => sum + p.nilai_investasi, 0);

        return {
            totalLokasi: filteredLokasis.length,
            totalInvestasi,
            byKategori,
            bySektor,
        };
    }, [filteredLokasis, filteredPeluangs]);

    // Helper variables
    const kategoris = Array.from(new Set(lokasis.map((l) => l.kategori)));
    const sektors = Array.from(new Set(peluangs.map((p) => p.sektor)));
    const maxInvestment = Math.max(...peluangs.map(p => p.nilai_investasi), 100000000000);

    // Toggle functions
    const toggleKategori = (kategori: string) => {
        setSelectedKategori((prev) =>
            prev.includes(kategori) ? prev.filter((k) => k !== kategori) : [...prev, kategori]
        );
    };

    const toggleSektor = (sektor: string) => {
        setSelectedSektor((prev) =>
            prev.includes(sektor) ? prev.filter((s) => s !== sektor) : [...prev, sektor]
        );
    };

    // Map initialization (runs once when entering map view)
    useEffect(() => {
        if (viewMode !== 'map' || !mapRef.current) return;

        import('leaflet').then((L) => {
            import('leaflet.markercluster').then(() => {
                // Only initialize if map doesn't exist
                if (mapInstanceRef.current) return;

                // Fix default icon paths
                delete (L.Icon.Default.prototype as any)._getIconUrl;
                L.Icon.Default.mergeOptions({
                    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
                });

                const map = L.map(mapRef.current!, {
                    center: [-1.2379, 116.8529],
                    zoom: 12,
                });

                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors',
                }).addTo(map);

                mapInstanceRef.current = map;
            });
        });

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, [viewMode]);

    // Update markers when filters change
    useEffect(() => {
        if (viewMode !== 'map' || !mapInstanceRef.current) return;

        import('leaflet').then((L) => {
            import('leaflet.markercluster').then(() => {
                const map = mapInstanceRef.current!;

                // Remove existing marker layers
                if (markersLayerRef.current) {
                    map.removeLayer(markersLayerRef.current);
                }
                if (investmentLayerRef.current) {
                    map.removeLayer(investmentLayerRef.current);
                }

                // Create new marker cluster groups
                const markersCluster = (L as any).markerClusterGroup({
                    maxClusterRadius: 50,
                    spiderfyOnMaxZoom: true,
                    showCoverageOnHover: false,
                    zoomToBoundsOnClick: true,
                });

                const investmentCluster = (L as any).markerClusterGroup({
                    maxClusterRadius: 60,
                    spiderfyOnMaxZoom: true,
                    showCoverageOnHover: false,
                    zoomToBoundsOnClick: true,
                    iconCreateFunction: function (cluster: any) {
                        return L.divIcon({
                            html: `<div style="background: #059669; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">${cluster.getChildCount()}</div>`,
                            className: 'marker-cluster',
                            iconSize: [40, 40],
                        });
                    },
                });

                // Add infrastructure markers
                if (showInfraLayer) {
                    filteredLokasis.forEach((lokasi) => {
                        const markerColor = kategoriIcons[lokasi.kategori]?.color || '#6b7280';
                        const markerIcon = kategoriIcons[lokasi.kategori]?.icon || '📍';

                        const customIcon = L.divIcon({
                            html: `
                                <div style="
                                    background: ${markerColor};
                                    width: 36px;
                                    height: 36px;
                                    border-radius: 50%;
                                    display: flex;
                                    align-items: center;
                                    justify-content: center;
                                    font-size: 18px;
                                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                                    border: 3px solid white;
                                ">
                                    ${markerIcon}
                                </div>
                            `,
                            className: 'custom-marker',
                            iconSize: [36, 36],
                            iconAnchor: [18, 18],
                        });

                        const marker = L.marker([lokasi.latitude, lokasi.longitude], { icon: customIcon });

                        marker.bindPopup(`
                            <div style="min-width: 220px;">
                                <h3 style="font-weight: bold; margin-bottom: 8px; color: ${markerColor}; font-size: 16px;">
                                    ${lokasi.nama}
                                </h3>
                                <p style="font-size: 12px; color: #666; margin-bottom: 4px;">
                                    <strong>Kategori:</strong> ${lokasi.kategori.replace('_', ' ')}
                                </p>
                                ${lokasi.sub_kategori ? `
                                    <p style="font-size: 12px; color: #666; margin-bottom: 4px;">
                                        <strong>Sub:</strong> ${lokasi.sub_kategori}
                                    </p>
                                ` : ''}
                                <p style="font-size: 12px; color: #666; margin-bottom: 4px;">
                                    <strong>Kecamatan:</strong> ${lokasi.kecamatan_nama}
                                </p>
                                ${lokasi.alamat ? `
                                    <p style="font-size: 12px; color: #888; margin-top: 8px;">
                                        📍 ${lokasi.alamat}
                                    </p>
                                ` : ''}
                            </div>
                        `);

                        markersCluster.addLayer(marker);
                    });

                    map.addLayer(markersCluster);
                }

                // Add investment markers
                if (showInvestmentLayer) {
                    filteredPeluangs.forEach((peluang) => {
                        const customIcon = L.divIcon({
                            html: `
                                <div style="
                                    background: #059669;
                                    width: 36px;
                                    height: 36px;
                                    border-radius: 50%;
                                    display: flex;
                                    align-items: center;
                                    justify-content: center;
                                    font-size: 18px;
                                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                                    border: 3px solid white;
                                ">
                                    💰
                                </div>
                            `,
                            className: 'custom-marker',
                            iconSize: [36, 36],
                            iconAnchor: [18, 18],
                        });

                        const marker = L.marker([peluang.latitude, peluang.longitude], { icon: customIcon });

                        marker.bindPopup(`
                            <div style="min-width: 220px;">
                                <h3 style="font-weight: bold; margin-bottom: 8px; color: #059669; font-size: 16px;">
                                    ${peluang.judul}
                                </h3>
                                <p style="font-size: 12px; color: #666; margin-bottom: 4px;">
                                    <strong>Sektor:</strong> ${peluang.sektor}
                                </p>
                                <p style="font-size: 12px; color: #666; margin-bottom: 4px;">
                                    <strong>Lokasi:</strong> ${peluang.lokasi}
                                </p>
                                <p style="font-size: 16px; font-weight: bold; color: #059669; margin-top: 8px;">
                                    Rp ${(peluang.nilai_investasi / 1_000_000_000).toFixed(1)} M
                                </p>
                            </div>
                        `);

                        investmentCluster.addLayer(marker);
                    });

                    map.addLayer(investmentCluster);
                }

                markersLayerRef.current = markersCluster;
                investmentLayerRef.current = investmentCluster;
            });
        });
    }, [filteredLokasis, filteredPeluangs, showInfraLayer, showInvestmentLayer]);

    // Map controls handlers
    const handleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    const handleReset = () => {
        if (mapInstanceRef.current) {
            mapInstanceRef.current.setView([-1.2379, 116.8529], 12);
        }
    };

    const handleLocate = () => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    if (mapInstanceRef.current) {
                        import('leaflet').then((L) => {
                            const { latitude, longitude } = position.coords;
                            mapInstanceRef.current!.setView([latitude, longitude], 15);

                            const userIcon = L.divIcon({
                                html: `<div style="background: #ef4444; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
                                iconSize: [20, 20],
                                iconAnchor: [10, 10],
                            });

                            L.marker([latitude, longitude], { icon: userIcon })
                                .addTo(mapInstanceRef.current!)
                                .bindPopup('Lokasi Anda')
                                .openPopup();
                        });
                    }
                },
                (error) => {
                    alert('Tidak dapat mengakses lokasi Anda. Pastikan izin lokasi diaktifkan.');
                }
            );
        } else {
            alert('Geolocation tidak didukung oleh browser Anda.');
        }
    };

    const handleExport = () => {
        if (mapInstanceRef.current) {
            alert('Fitur export akan segera tersedia!');
        }
    };

    const handleSearchSelect = (result: any) => {
        if (mapInstanceRef.current) {
            mapInstanceRef.current.setView([result.latitude, result.longitude], 16);
        }
    };

    return (
        <>
            <Head title="Peta Interaktif - Potensi Investasi Balikpapan" />

            <div className="flex h-screen flex-col bg-slate-100 font-[Plus_Jakarta_Sans]">
                {/* Header */}
                <header className="z-50 border-b border-slate-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/investasi"
                                className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100"
                            >
                                <ArrowLeft className="h-5 w-5" />
                                <span className="hidden sm:inline">Kembali</span>
                            </Link>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#0369a1]">
                                    <MapPin className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h1 className="font-bold text-slate-800">Peta Interaktif</h1>
                                    <p className="text-xs text-slate-500">
                                        Infrastruktur & Peluang Investasi
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className="hidden md:block flex-1 max-w-md mx-4">
                            <MapSearchBar
                                lokasis={lokasis}
                                peluangs={peluangs}
                                onSelectResult={handleSearchSelect}
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            {/* View Toggle */}
                            <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                                <button
                                    onClick={() => setViewMode('map')}
                                    className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${viewMode === 'map'
                                        ? 'bg-white text-[#0ea5e9] shadow-sm'
                                        : 'text-slate-600'
                                        }`}
                                >
                                    <Map className="h-4 w-4" />
                                    <span className="hidden sm:inline">Peta</span>
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${viewMode === 'list'
                                        ? 'bg-white text-[#0ea5e9] shadow-sm'
                                        : 'text-slate-600'
                                        }`}
                                >
                                    <List className="h-4 w-4" />
                                    <span className="hidden sm:inline">Daftar</span>
                                </button>
                            </div>

                            {/* Filter Toggle */}
                            <button
                                onClick={() => setShowSidebar(!showSidebar)}
                                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${showSidebar
                                    ? 'bg-[#0ea5e9] text-white'
                                    : 'border border-slate-200 bg-white text-slate-600'
                                    }`}
                            >
                                <Filter className="h-4 w-4" />
                                <span className="hidden sm:inline">Filter</span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <div className="flex flex-1 overflow-hidden">
                    {/* Sidebar */}
                    {showSidebar && (
                        <aside className="w-72 shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-4">
                            {/* Layer Controls */}
                            <div className="mb-6">
                                <div className="mb-3 flex items-center gap-2">
                                    <Layers className="h-5 w-5 text-slate-600" />
                                    <h2 className="font-semibold text-slate-800">Layer Peta</h2>
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 cursor-pointer hover:bg-slate-100">
                                        <input
                                            type="checkbox"
                                            checked={showInfraLayer}
                                            onChange={(e) => setShowInfraLayer(e.target.checked)}
                                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="text-sm font-medium text-slate-700">Infrastruktur</span>
                                    </label>
                                    <label className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 cursor-pointer hover:bg-slate-100">
                                        <input
                                            type="checkbox"
                                            checked={showInvestmentLayer}
                                            onChange={(e) => setShowInvestmentLayer(e.target.checked)}
                                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="text-sm font-medium text-slate-700">Peluang Investasi</span>
                                    </label>
                                    <label className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 cursor-pointer hover:bg-slate-100">
                                        <input
                                            type="checkbox"
                                            checked={showStatistics}
                                            onChange={(e) => setShowStatistics(e.target.checked)}
                                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="text-sm font-medium text-slate-700">Panel Statistik</span>
                                    </label>
                                </div>
                            </div>

                            {/* Kecamatan Filter */}
                            <div className="mb-6">
                                <h3 className="mb-3 text-sm font-semibold text-slate-700">Filter Kecamatan</h3>
                                <select
                                    value={selectedKecamatan || ''}
                                    onChange={(e) => setSelectedKecamatan(e.target.value || null)}
                                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                >
                                    <option value="">Semua Kecamatan</option>
                                    {kecamatans.map((kec) => (
                                        <option key={kec.id} value={kec.nama}>
                                            {kec.nama}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Category Filter */}
                            <div className="mb-6">
                                <div className="mb-3 flex items-center justify-between">
                                    <h2 className="font-semibold text-slate-800">Filter Kategori</h2>
                                    {selectedKategori.length > 0 && (
                                        <button
                                            onClick={() => setSelectedKategori([])}
                                            className="text-xs text-[#0ea5e9] hover:underline"
                                        >
                                            Reset
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    {kategoris.map((kategori) => {
                                        const isActive = selectedKategori.includes(kategori);
                                        const count = lokasis.filter((l) => l.kategori === kategori).length;

                                        return (
                                            <button
                                                key={kategori}
                                                onClick={() => toggleKategori(kategori)}
                                                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors ${isActive
                                                    ? 'bg-[#0ea5e9]/10 text-[#0ea5e9]'
                                                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                                                    }`}
                                            >
                                                <div
                                                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${isActive ? 'bg-[#0ea5e9] text-white' : 'bg-white text-slate-500'
                                                        }`}
                                                >
                                                    {kategoriIconComponents[kategori] || <Building2 className="h-5 w-5" />}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-medium capitalize">
                                                        {kategori.replace('_', ' ')}
                                                    </p>
                                                    <p className="text-xs text-slate-400">{count} lokasi</p>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sector Filter */}
                            <div className="mb-6">
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="text-sm font-semibold text-slate-700">Filter Sektor</h3>
                                    {selectedSektor.length > 0 && (
                                        <button
                                            onClick={() => setSelectedSektor([])}
                                            className="text-xs text-[#0ea5e9] hover:underline"
                                        >
                                            Reset
                                        </button>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    {sektors.map((sektor) => {
                                        const isActive = selectedSektor.includes(sektor);
                                        const count = peluangs.filter((p) => p.sektor === sektor).length;

                                        return (
                                            <button
                                                key={sektor}
                                                onClick={() => toggleSektor(sektor)}
                                                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${isActive
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                                                    }`}
                                            >
                                                <span className="capitalize">{sektor}</span>
                                                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold">
                                                    {count}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Investment Range */}
                            <div className="mb-6">
                                <h3 className="mb-3 text-sm font-semibold text-slate-700">Nilai Investasi</h3>
                                <div className="space-y-2">
                                    <input
                                        type="range"
                                        min="0"
                                        max={maxInvestment}
                                        step="1000000000"
                                        value={investmentRange[1]}
                                        onChange={(e) => setInvestmentRange([0, parseInt(e.target.value)])}
                                        className="w-full"
                                    />
                                    <div className="flex justify-between text-xs text-slate-500">
                                        <span>Rp 0</span>
                                        <span>Rp {(investmentRange[1] / 1_000_000_000).toFixed(0)} M</span>
                                    </div>
                                </div>
                            </div>

                            {/* Legend */}
                            <div className="border-t border-slate-200 pt-4">
                                <h3 className="mb-3 text-sm font-semibold text-slate-600">Legenda</h3>
                                <div className="space-y-2 text-sm">
                                    {Object.entries(kategoriIcons).map(([key, val]) => (
                                        <div key={key} className="flex items-center gap-2">
                                            <span
                                                className="flex h-6 w-6 items-center justify-center rounded-full text-xs"
                                                style={{ background: val.color }}
                                            >
                                                {val.icon}
                                            </span>
                                            <span className="capitalize text-slate-600">
                                                {key.replace('_', ' ')}
                                            </span>
                                        </div>
                                    ))}
                                    <div className="flex items-center gap-2">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs">
                                            💰
                                        </span>
                                        <span className="text-slate-600">Peluang Investasi</span>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    )}

                    {/* Map / List View */}
                    <main className="relative flex-1 overflow-hidden">
                        {viewMode === 'map' ? (
                            <>
                                <div ref={mapRef} className="h-full w-full" />
                                <MapControls
                                    onFullscreen={handleFullscreen}
                                    onReset={handleReset}
                                    onLocate={handleLocate}
                                    onExport={handleExport}
                                    isFullscreen={isFullscreen}
                                />
                                <MapStatisticsPanel statistics={mapStatistics} visible={showStatistics} />
                            </>
                        ) : (
                            <div className="h-full overflow-y-auto p-4">
                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {filteredLokasis.map((lokasi) => (
                                        <div
                                            key={lokasi.id}
                                            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                                        >
                                            <div className="mb-3 flex items-start gap-3">
                                                <div
                                                    className="flex h-12 w-12 items-center justify-center rounded-lg text-xl text-white"
                                                    style={{
                                                        background: kategoriIcons[lokasi.kategori]?.color || '#6b7280',
                                                    }}
                                                >
                                                    {kategoriIcons[lokasi.kategori]?.icon || '📍'}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-slate-800">
                                                        {lokasi.nama}
                                                    </h3>
                                                    <p className="text-sm capitalize text-slate-500">
                                                        {lokasi.kategori.replace('_', ' ')}
                                                        {lokasi.sub_kategori && ` • ${lokasi.sub_kategori}`}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-sm text-slate-600">
                                                <p className="flex items-center gap-1">
                                                    <MapPin className="h-4 w-4 text-slate-400" />
                                                    {lokasi.kecamatan_nama}
                                                </p>
                                                {lokasi.alamat && (
                                                    <p className="mt-1 text-slate-400">{lokasi.alamat}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </>
    );
}
