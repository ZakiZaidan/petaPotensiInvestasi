import { Head, Link } from '@inertiajs/react';
import PublicNavbar from '@/components/public-navbar';
import PublicFooter from '@/components/public-footer';
import { useTranslation } from '@/contexts/TranslationContext';
import {
    Book,
    Calendar,
    Download,
    ExternalLink,
    FileText,
    Search,
    Eye,
    X,
} from 'lucide-react';
import { useState } from 'react';

type Regulasi = {
    id: number;
    nomor: string;
    judul: string;
    jenis: string;
    ringkasan: string | null;
    file_pdf: string | null;
    link_external: string | null;
    tanggal_ditetapkan: string | null;
};

type Props = {
    regulasis: Regulasi[];
};

const jenisConfig: Record<string, { color: string; label: string }> = {
    perda: { color: '#3b82f6', label: 'Peraturan Daerah' },
    perwali: { color: '#10b981', label: 'Peraturan Walikota' },
    sk: { color: '#f59e0b', label: 'Surat Keputusan' },
    sop: { color: '#8b5cf6', label: 'SOP' },
};

export default function Regulasi({ regulasis = [] }: Props) {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');
    const [filterJenis, setFilterJenis] = useState('semua');
    const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
    const [selectedTitle, setSelectedTitle] = useState<string>('');

    const filteredData = regulasis.filter((r) => {
        const searchMatch =
            r.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.nomor.toLowerCase().includes(searchQuery.toLowerCase());
        const jenisMatch = filterJenis === 'semua' || r.jenis === filterJenis;
        return searchMatch && jenisMatch;
    });

    return (
        <>
            <Head title="Regulasi - Potensi Investasi Balikpapan">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=plus-jakarta-sans:400,500,600,700,800"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-slate-50 font-[Plus_Jakarta_Sans]">
                <PublicNavbar activeRoute="/investasi/regulasi" />

                <main className="mx-auto max-w-7xl px-4 py-8">
                    {/* Search and Filter */}
                    <div className="mb-8 flex flex-wrap items-end gap-4">
                        <div className="flex-1">
                            <label className="mb-1 block text-xs font-medium text-slate-900">
                                {t('regulations.search')}
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder={t('regulations.searchPlaceholder')}
                                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-900">{t('regulations.type')}</label>
                            <select
                                value={filterJenis}
                                onChange={(e) => setFilterJenis(e.target.value)}
                                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                            >
                                <option value="semua">{t('regulations.allTypes')}</option>
                                {Object.entries(jenisConfig).map(([key, val]) => (
                                    <option key={key} value={key}>
                                        {val.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Regulasi List */}
                    <div className="space-y-4">
                        {filteredData.map((item) => {
                            const config = jenisConfig[item.jenis] || { color: '#6b7280', label: 'Lainnya' };

                            return (
                                <div
                                    key={item.id}
                                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                                >
                                    <div className="flex items-start gap-4 p-5">
                                        <div
                                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
                                            style={{ backgroundColor: config.color }}
                                        >
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="mb-2 flex flex-wrap items-center gap-2">
                                                <span
                                                    className="rounded-full px-3 py-1 text-xs font-medium text-white"
                                                    style={{ backgroundColor: config.color }}
                                                >
                                                    {config.label}
                                                </span>
                                                <span className="text-sm font-medium text-slate-900">
                                                    {item.nomor}
                                                </span>
                                            </div>
                                            <h3 className="mb-2 font-bold text-slate-800">{item.judul}</h3>
                                            {item.ringkasan && (
                                                <p className="mb-3 text-sm text-slate-500">{item.ringkasan}</p>
                                            )}
                                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                                                {item.tanggal_ditetapkan && (
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-4 w-4" />
                                                        {new Date(item.tanggal_ditetapkan).toLocaleDateString(
                                                            'id-ID',
                                                            {
                                                                year: 'numeric',
                                                                month: 'long',
                                                                day: 'numeric',
                                                            }
                                                        )}
                                                    </span>
                                                )}
                                                {item.file_pdf && (
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => {
                                                                setSelectedPdf(item.file_pdf);
                                                                setSelectedTitle(item.judul);
                                                            }}
                                                            className="flex items-center gap-1 text-[#0ea5e9] hover:underline"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                            Lihat PDF
                                                        </button>
                                                        <a
                                                            href={item.file_pdf}
                                                            className="flex items-center gap-1 text-[#0ea5e9] hover:underline"
                                                            download
                                                        >
                                                            <Download className="h-4 w-4" />
                                                            Unduh
                                                        </a>
                                                    </div>
                                                )}
                                                {item.link_external && (
                                                    <a
                                                        href={item.link_external}
                                                        target="_blank"
                                                        rel="noopener"
                                                        className="flex items-center gap-1 text-[#0ea5e9] hover:underline"
                                                    >
                                                        <ExternalLink className="h-4 w-4" />
                                                        Lihat Detail
                                                    </a>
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
                            <Book className="mx-auto mb-4 h-16 w-16 text-slate-300" />
                            <p className="text-slate-500">Tidak ada regulasi ditemukan</p>
                        </div>
                    )}

                    {/* Quick Links */}
                    <div className="mt-12">
                        <h2 className="mb-4 text-lg font-bold text-slate-800">Tautan Perizinan</h2>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                { name: 'OSS (Online Single Submission)', url: 'https://oss.go.id' },
                                { name: 'SPONTAN Balikpapan', url: '#' },
                                { name: 'SIM-BG', url: '#' },
                                { name: 'IMTN', url: '#' },
                            ].map((link) => (
                                <a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener"
                                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md"
                                >
                                    <span className="font-medium text-slate-900">{link.name}</span>
                                    <ExternalLink className="h-5 w-5 text-slate-400" />
                                </a>
                            ))}
                        </div>
                    </div>
                </main>

                <PublicFooter />
            </div>

            {/* PDF Viewer Modal */}
            {selectedPdf && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
                    <div className="relative h-[90vh] w-[95vw] max-w-6xl rounded-lg bg-white shadow-xl">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b border-slate-200 p-4">
                            <h3 className="text-lg font-semibold text-slate-900 truncate pr-4">
                                {selectedTitle}
                            </h3>
                            <div className="flex items-center gap-2">
                                <a
                                    href={selectedPdf}
                                    download
                                    className="flex items-center gap-1 rounded-lg bg-[#0ea5e9] px-3 py-2 text-sm text-white hover:bg-[#0284c7] transition-colors"
                                >
                                    <Download className="h-4 w-4" />
                                    Unduh
                                </a>
                                <button
                                    onClick={() => setSelectedPdf(null)}
                                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        {/* PDF Viewer */}
                        <div className="h-[calc(90vh-4rem)] overflow-hidden">
                            <iframe
                                src={`${selectedPdf}#toolbar=1&navpanes=1&scrollbar=1`}
                                className="h-full w-full border-0"
                                title={selectedTitle}
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
