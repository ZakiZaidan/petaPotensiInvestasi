import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, TrendingUp, Building2, X, Minimize2, Maximize2 } from 'lucide-react';
import { useState } from 'react';

type MapStatistics = {
    totalLokasi: number;
    totalInvestasi: number;
    byKategori: Record<string, number>;
    bySektor: Record<string, number>;
};

type Props = {
    statistics: MapStatistics;
    visible: boolean;
};

export default function MapStatisticsPanel({ statistics, visible }: Props) {
    const [isMinimized, setIsMinimized] = useState(false);

    if (!visible) return null;

    const formatRupiah = (num: number): string => {
        if (num >= 1_000_000_000_000) {
            return `Rp ${(num / 1_000_000_000_000).toFixed(1)} T`;
        } else if (num >= 1_000_000_000) {
            return `Rp ${(num / 1_000_000_000).toFixed(1)} M`;
        }
        return `Rp ${num.toLocaleString('id-ID')}`;
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed bottom-4 right-4 z-[1000] w-80 rounded-2xl bg-white shadow-2xl"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-200 p-4">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                            <BarChart3 className="h-4 w-4" />
                        </div>
                        <h3 className="font-semibold text-slate-800">Statistik Area</h3>
                    </div>
                    <div className="flex items-center gap-1">
                        <button
                            onClick={() => setIsMinimized(!isMinimized)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        >
                            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                        </button>
                    </div>
                </div>

                {/* Content */}
                {!isMinimized && (
                    <div className="p-4 space-y-4">
                        {/* Summary Cards */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 p-3">
                                <div className="flex items-center gap-2 mb-1">
                                    <Building2 className="h-4 w-4 text-blue-600" />
                                    <p className="text-xs text-slate-600">Total Lokasi</p>
                                </div>
                                <p className="text-2xl font-bold text-blue-600">{statistics.totalLokasi}</p>
                            </div>
                            <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-green-50 p-3">
                                <div className="flex items-center gap-2 mb-1">
                                    <TrendingUp className="h-4 w-4 text-emerald-600" />
                                    <p className="text-xs text-slate-600">Investasi</p>
                                </div>
                                <p className="text-lg font-bold text-emerald-600">
                                    {formatRupiah(statistics.totalInvestasi)}
                                </p>
                            </div>
                        </div>

                        {/* By Category */}
                        {Object.keys(statistics.byKategori).length > 0 && (
                            <div>
                                <h4 className="mb-2 text-sm font-semibold text-slate-700">Per Kategori</h4>
                                <div className="space-y-2">
                                    {Object.entries(statistics.byKategori).map(([kategori, count]) => (
                                        <div key={kategori} className="flex items-center justify-between">
                                            <span className="text-sm capitalize text-slate-600">
                                                {kategori.replace('_', ' ')}
                                            </span>
                                            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">
                                                {count}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* By Sector */}
                        {Object.keys(statistics.bySektor).length > 0 && (
                            <div>
                                <h4 className="mb-2 text-sm font-semibold text-slate-700">Per Sektor</h4>
                                <div className="space-y-2">
                                    {Object.entries(statistics.bySektor).map(([sektor, count]) => (
                                        <div key={sektor} className="flex items-center justify-between">
                                            <span className="text-sm capitalize text-slate-600">{sektor}</span>
                                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                                                {count}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <p className="text-xs text-slate-400 text-center pt-2 border-t border-slate-100">
                            Data berdasarkan area yang terlihat
                        </p>
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
