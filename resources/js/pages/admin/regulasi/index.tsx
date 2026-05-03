import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import { Edit, FileText, Plus, Scale, Trash2, X, Upload, Eye, Download } from 'lucide-react';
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

const jenisOptions = [
    { value: 'perda', label: 'Peraturan Daerah' },
    { value: 'perwali', label: 'Peraturan Walikota' },
    { value: 'sk', label: 'Surat Keputusan' },
    { value: 'sop', label: 'SOP' },
];

const emptyForm = {
    nomor: '',
    judul: '',
    jenis: 'perda',
    ringkasan: '',
    file_pdf: null as File | null,
    link_external: '',
    tanggal_ditetapkan: '',
};

export default function RegulasiIndex({ regulasis }: Props) {
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
    const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
    const [selectedTitle, setSelectedTitle] = useState<string>('');

    const { data, setData, post, put, processing, reset } = useForm(emptyForm);

    const openCreate = () => { reset(); setEditingId(null); setShowModal(true); };

    const openEdit = (item: Regulasi) => {
        setData({
            nomor: item.nomor,
            judul: item.judul,
            jenis: item.jenis,
            ringkasan: item.ringkasan || '',
            file_pdf: null,
            link_external: item.link_external || '',
            tanggal_ditetapkan: item.tanggal_ditetapkan || '',
        });
        setEditingId(item.id);
        setShowModal(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        console.log('Form submission data:', {
            editingId,
            hasFile: !!data.file_pdf,
            fileName: data.file_pdf?.name,
            fileSize: data.file_pdf?.size,
            formData: data
        });

        if (editingId) {
            put(`/admin/investasi/regulasi/${editingId}`, {
                forceFormData: true,
                onSuccess: () => {
                    console.log('Update successful');
                    setShowModal(false);
                    reset();
                },
                onError: (errors) => {
                    console.error('Update errors:', errors);
                }
            });
        } else {
            post('/admin/investasi/regulasi', {
                forceFormData: true,
                onSuccess: () => {
                    console.log('Create successful');
                    setShowModal(false);
                    reset();
                },
                onError: (errors) => {
                    console.error('Create errors:', errors);
                }
            });
        }
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/investasi/regulasi/${id}`, { onSuccess: () => setDeleteConfirm(null) });
    };

    return (
        <AdminLayout title="Kelola Regulasi" currentPage="regulasi">
            <Head title="Kelola Regulasi - Admin" />

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Regulasi</h2>
                    <p className="text-sm text-slate-500">{regulasis.length} data tersedia</p>
                </div>
                <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/30 hover:from-sky-600 hover:to-blue-700"><Plus className="h-4 w-4" /> Tambah</button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Nomor</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Judul</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Jenis</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">PDF</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Tanggal</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {regulasis.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                                <td className="px-4 py-3 text-sm font-medium text-slate-800">{item.nomor}</td>
                                <td className="px-4 py-3"><p className="text-sm text-slate-700">{item.judul}</p></td>
                                <td className="px-4 py-3"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-600">{jenisOptions.find(j => j.value === item.jenis)?.label || item.jenis}</span></td>
                                <td className="px-4 py-3">
                                    {item.file_pdf ? (
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => {
                                                    setSelectedPdf(item.file_pdf);
                                                    setSelectedTitle(item.judul);
                                                }}
                                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0ea5e9]"
                                                title="Lihat PDF"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </button>
                                            <a
                                                href={item.file_pdf}
                                                download
                                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-green-600"
                                                title="Download PDF"
                                            >
                                                <Download className="h-4 w-4" />
                                            </a>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-slate-400">Tidak ada</span>
                                    )}
                                </td>
                                <td className="px-4 py-3 text-sm text-slate-500">{item.tanggal_ditetapkan ? new Date(item.tanggal_ditetapkan).toLocaleDateString('id-ID') : '-'}</td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button onClick={() => openEdit(item)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-[#0ea5e9]"><Edit className="h-4 w-4" /></button>
                                        <button onClick={() => setDeleteConfirm(item.id)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {regulasis.length === 0 && <div className="py-12 text-center"><FileText className="mx-auto mb-4 h-12 w-12 text-slate-300" /><p className="text-slate-500">Belum ada regulasi</p></div>}
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <h2 className="text-lg font-bold text-slate-800">{editingId ? 'Edit' : 'Tambah'} Regulasi</h2>
                            <button onClick={() => setShowModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div><label className="mb-1 block text-sm font-medium text-slate-900">Nomor <span className="text-red-500">*</span></label><input type="text" value={data.nomor} onChange={(e) => setData('nomor', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" required /></div>
                            <div><label className="mb-1 block text-sm font-medium text-slate-900">Judul <span className="text-red-500">*</span></label><input type="text" value={data.judul} onChange={(e) => setData('judul', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" required /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="mb-1 block text-sm font-medium text-slate-900">Jenis</label><select value={data.jenis} onChange={(e) => setData('jenis', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 focus:border-[#0ea5e9] focus:outline-none">{jenisOptions.map((j) => <option key={j.value} value={j.value}>{j.label}</option>)}</select></div>
                                <div><label className="mb-1 block text-sm font-medium text-slate-900">Tanggal</label><input type="date" value={data.tanggal_ditetapkan} onChange={(e) => setData('tanggal_ditetapkan', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 focus:border-[#0ea5e9] focus:outline-none" /></div>
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-900">File PDF</label>
                                <div className="relative">
                                    {editingId && (
                                        <div className="mb-2 text-sm text-slate-600">
                                            {regulasis.find(r => r.id === editingId)?.file_pdf ? (
                                                <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                                                    <FileText className="h-4 w-4 text-slate-500" />
                                                    <span>File saat ini tersedia</span>
                                                    <a
                                                        href={regulasis.find(r => r.id === editingId)?.file_pdf || '#'}
                                                        target="_blank"
                                                        className="text-[#0ea5e9] hover:underline"
                                                    >
                                                        Lihat file
                                                    </a>
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg text-slate-500">
                                                    <FileText className="h-4 w-4" />
                                                    <span>Belum ada file PDF</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        onChange={(e) => setData('file_pdf', e.target.files?.[0] || null)}
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#0ea5e9] file:text-white hover:file:bg-[#0284c7] focus:border-[#0ea5e9] focus:outline-none"
                                    />
                                    {data.file_pdf && (
                                        <div className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                                            <FileText className="h-4 w-4" />
                                            <span>{data.file_pdf.name}</span>
                                            <span className="text-slate-400">({(data.file_pdf.size / 1024 / 1024).toFixed(2)} MB)</span>
                                        </div>
                                    )}
                                    {editingId && (
                                        <div className="mt-1 text-xs text-slate-500">
                                            {data.file_pdf ? 'File baru akan mengganti file yang ada' : 'Pilih file PDF untuk mengganti atau menambah file'}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div><label className="mb-1 block text-sm font-medium text-slate-900">Link External</label><input type="url" value={data.link_external} onChange={(e) => setData('link_external', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" /></div>
                            <div><label className="mb-1 block text-sm font-medium text-slate-900">Ringkasan</label><textarea value={data.ringkasan} onChange={(e) => setData('ringkasan', e.target.value)} rows={3} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" /></div>
                            <div className="flex justify-end gap-3 pt-2">
                                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50">Batal</button>
                                <button type="submit" disabled={processing} className="rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-2 text-sm font-medium text-white hover:from-sky-600 hover:to-blue-700 disabled:opacity-50">{processing ? 'Menyimpan...' : 'Simpan'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center">
                        <Trash2 className="mx-auto mb-4 h-12 w-12 text-red-500" />
                        <h3 className="mb-2 text-lg font-bold text-slate-800">Hapus Regulasi?</h3>
                        <p className="mb-6 text-sm text-slate-500">Data yang dihapus tidak dapat dikembalikan.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setDeleteConfirm(null)} className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50">Batal</button>
                            <button onClick={() => deleteConfirm && handleDelete(deleteConfirm)} className="flex-1 rounded-lg bg-red-500 py-2 text-sm font-medium text-white hover:bg-red-600">Hapus</button>
                        </div>
                    </div>
                </div>
            )}

            {selectedPdf && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
                    <div className="relative h-[90vh] w-[95vw] max-w-6xl rounded-lg bg-white shadow-xl">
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
        </AdminLayout>
    );
}
