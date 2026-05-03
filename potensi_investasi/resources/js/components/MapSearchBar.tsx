import { Search, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

type SearchResult = {
    id: number;
    nama: string;
    kategori: string;
    kecamatan: string;
    latitude: number;
    longitude: number;
    type: 'lokasi' | 'peluang';
};

type Props = {
    lokasis: any[];
    peluangs: any[];
    onSelectResult: (result: SearchResult) => void;
};

export default function MapSearchBar({ lokasis, peluangs, onSelectResult }: Props) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [showResults, setShowResults] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowResults(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (query.length < 2) {
            setResults([]);
            return;
        }

        const searchQuery = query.toLowerCase();

        // Search in lokasis
        const lokasiResults: SearchResult[] = lokasis
            .filter(l =>
                l.nama.toLowerCase().includes(searchQuery) ||
                l.kategori.toLowerCase().includes(searchQuery) ||
                l.kecamatan_nama.toLowerCase().includes(searchQuery) ||
                (l.alamat && l.alamat.toLowerCase().includes(searchQuery))
            )
            .slice(0, 5)
            .map(l => ({
                id: l.id,
                nama: l.nama,
                kategori: l.kategori,
                kecamatan: l.kecamatan_nama,
                latitude: l.latitude,
                longitude: l.longitude,
                type: 'lokasi' as const,
            }));

        // Search in peluangs
        const peluangResults: SearchResult[] = peluangs
            .filter(p =>
                p.judul.toLowerCase().includes(searchQuery) ||
                p.sektor.toLowerCase().includes(searchQuery) ||
                p.lokasi.toLowerCase().includes(searchQuery)
            )
            .slice(0, 3)
            .map(p => ({
                id: p.id,
                nama: p.judul,
                kategori: p.sektor,
                kecamatan: p.lokasi,
                latitude: p.latitude,
                longitude: p.longitude,
                type: 'peluang' as const,
            }));

        setResults([...lokasiResults, ...peluangResults]);
        setShowResults(true);
    }, [query, lokasis, peluangs]);

    const handleSelect = (result: SearchResult) => {
        onSelectResult(result);
        setQuery('');
        setShowResults(false);
    };

    const handleClear = () => {
        setQuery('');
        setResults([]);
        setShowResults(false);
    };

    return (
        <div ref={searchRef} className="relative w-full max-w-md">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari lokasi, infrastruktur, atau peluang..."
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {query && (
                    <button
                        onClick={handleClear}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            {/* Results Dropdown */}
            {showResults && results.length > 0 && (
                <div className="absolute top-full mt-2 w-full rounded-lg border border-slate-200 bg-white shadow-xl z-50 max-h-96 overflow-y-auto">
                    {results.map((result) => (
                        <button
                            key={`${result.type}-${result.id}`}
                            onClick={() => handleSelect(result)}
                            className="w-full border-b border-slate-100 p-3 text-left hover:bg-slate-50 last:border-b-0"
                        >
                            <div className="flex items-start gap-3">
                                <div className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold text-white ${result.type === 'peluang' ? 'bg-emerald-500' : 'bg-blue-500'
                                    }`}>
                                    {result.type === 'peluang' ? '💰' : '📍'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-slate-800 truncate">{result.nama}</p>
                                    <p className="text-xs text-slate-500 capitalize">
                                        {result.kategori} • {result.kecamatan}
                                    </p>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            )}

            {showResults && query.length >= 2 && results.length === 0 && (
                <div className="absolute top-full mt-2 w-full rounded-lg border border-slate-200 bg-white p-4 text-center text-sm text-slate-500 shadow-xl">
                    Tidak ada hasil untuk "{query}"
                </div>
            )}
        </div>
    );
}
