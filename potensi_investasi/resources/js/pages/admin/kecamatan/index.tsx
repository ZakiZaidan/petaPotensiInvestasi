import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import { Edit, MapPin, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';

type Kecamatan = {
    id: number;
    nama: string;
    latitude: number | null;
    longitude: number | null;
    populasi: number;
    luas_km2: number | null;
};

type Props = {
    kecamatans: Kecamatan[];
};

const emptyForm = { nama: '', latitude: '', longitude: '', populasi: '', luas_km2: '' };

export default function KecamatanIndex({ kecamatans }: Props) {
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

    const { data, setData, post, put, processing, reset } = useForm(emptyForm);

    const openCreate = () => { reset(); setEditingId(null); setShowModal(true); };

    const openEdit = (item: Kecamatan) => {
        setData({
            nama: item.nama,
            latitude: item.latitude ? String(item.latitude) : '',
            longitude: item.longitude ? String(item.longitude) : '',
            populasi: String(item.populasi),
            luas_km2: item.luas_km2 ? String(item.luas_km2) : '',
        });
        setEditingId(item.id);
        setShowModal(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            put(`/admin/investasi/kecamatan/${editingId}`, { onSuccess: () => { setShowModal(false); reset(); } });
        } else {
            post('/admin/investasi/kecamatan', { onSuccess: () => { setShowModal(false); reset(); } });
        }
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/investasi/kecamatan/${id}`, { onSuccess: () => setDeleteConfirm(null) });
    };

    return (
        <AdminLayout title="Kelola Kecamatan" currentPage="kecamatan">
            <Head title="Kelola Kecamatan - Admin" />

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Kecamatan</h2>
                    <p className="text-sm text-slate-500">{kecamatans.length} data tersedia</p>
                </div>
                <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/30 hover:from-sky-600 hover:to-blue-700"><Plus className="h-4 w-4" /> Tambah</button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Nama</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Koordinat</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Populasi</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Luas (km²)</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {kecamatans.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                                <td className="px-4 py-3 font-medium text-slate-800">{item.nama}</td>
                                <td className="px-4 py-3 text-sm text-slate-500">
                                    {item.latitude && item.longitude
                                        ? `${Number(item.latitude).toFixed(4)}, ${Number(item.longitude).toFixed(4)}`
                                        : '-'}
                                </td>
                                <td className="px-4 py-3 text-sm text-slate-900">{item.populasi?.toLocaleString('id-ID') || '0'}</td>
                                <td className="px-4 py-3 text-sm text-slate-500">{item.luas_km2 ? Number(item.luas_km2).toFixed(2) : '-'}</td>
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
                {kecamatans.length === 0 && <div className="py-12 text-center"><MapPin className="mx-auto mb-4 h-12 w-12 text-slate-300" /><p className="text-slate-500">Belum ada kecamatan</p></div>}
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <h2 className="text-lg font-bold text-slate-800">{editingId ? 'Edit' : 'Tambah'} Kecamatan</h2>
                            <button onClick={() => setShowModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div><label className="mb-1 block text-sm font-medium text-slate-900">Nama <span className="text-red-500">*</span></label><input type="text" value={data.nama} onChange={(e) => setData('nama', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" required /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="mb-1 block text-sm font-medium text-slate-900">Latitude</label><input type="number" step="any" value={data.latitude} onChange={(e) => setData('latitude', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" /></div>
                                <div><label className="mb-1 block text-sm font-medium text-slate-900">Longitude</label><input type="number" step="any" value={data.longitude} onChange={(e) => setData('longitude', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="mb-1 block text-sm font-medium text-slate-900">Populasi</label><input type="number" value={data.populasi} onChange={(e) => setData('populasi', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" /></div>
                                <div><label className="mb-1 block text-sm font-medium text-slate-900">Luas (km²)</label><input type="number" step="any" value={data.luas_km2} onChange={(e) => setData('luas_km2', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" /></div>
                            </div>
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
                        <h3 className="mb-2 text-lg font-bold text-slate-800">Hapus Kecamatan?</h3>
                        <p className="mb-6 text-sm text-slate-500">Infrastruktur terkait akan kehilangan relasi.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setDeleteConfirm(null)} className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50">Batal</button>
                            <button onClick={() => deleteConfirm && handleDelete(deleteConfirm)} className="flex-1 rounded-lg bg-red-500 py-2 text-sm font-medium text-white hover:bg-red-600">Hapus</button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
