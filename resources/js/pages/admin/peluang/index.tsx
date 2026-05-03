import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import {
    Building2,
    Edit,
    Plus,
    Trash2,
    TrendingUp,
    X,
} from 'lucide-react';
import { useState } from 'react';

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
    kecamatan_id: number | null;
    kecamatan_nama: string | null;
    status: string;
    gambar: string | null;
};

type Kecamatan = {
    id: number;
    nama: string;
};

type Props = {
    peluangs: Peluang[];
    kecamatans: Kecamatan[];
};

const sektorOptions = ['pariwisata', 'industri', 'perdagangan', 'jasa', 'properti', 'infrastruktur'];
const statusOptions = ['tersedia', 'proses', 'terealisasi'];

const emptyForm = {
    judul: '',
    kbu: '',
    tahun: '',
    sektor: 'pariwisata',
    deskripsi: '',
    deskripsi_lengkap: '',
    nilai_investasi: '',
    irr: '',
    npv: '',
    payback_period: '',
    luas_lahan: '',
    lokasi: '',
    latitude: '',
    longitude: '',
    kecamatan_id: '',
    status: 'tersedia',
    gambar: null as File | null,
    _method: '' as string,
};

function formatRupiah(num: number): string {
    if (num >= 1_000_000_000_000) return `Rp ${(num / 1_000_000_000_000).toFixed(1)} T`;
    if (num >= 1_000_000_000) return `Rp ${(num / 1_000_000_000).toFixed(0)} M`;
    return `Rp ${num.toLocaleString('id-ID')}`;
}

export default function PeluangIndex({ peluangs, kecamatans }: Props) {
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm(emptyForm);

    const openCreate = () => {
        reset();
        setEditingId(null);
        setShowModal(true);
    };

    const openEdit = (item: Peluang) => {
        setData({
            judul: item.judul,
            kbu: item.kbu || '',
            tahun: item.tahun ? String(item.tahun) : '',
            sektor: item.sektor,
            deskripsi: item.deskripsi,
            deskripsi_lengkap: item.deskripsi_lengkap || '',
            nilai_investasi: item.nilai_investasi ? String(item.nilai_investasi) : '',
            irr: item.irr ? String(item.irr) : '',
            npv: item.npv ? String(item.npv) : '',
            payback_period: item.payback_period ? String(item.payback_period) : '',
            luas_lahan: item.luas_lahan ? String(item.luas_lahan) : '',
            lokasi: item.lokasi,
            latitude: item.latitude ? String(item.latitude) : '',
            longitude: item.longitude ? String(item.longitude) : '',
            kecamatan_id: item.kecamatan_id ? String(item.kecamatan_id) : '',
            status: item.status,
            gambar: null,
            _method: 'PUT',
        });
        setEditingId(item.id);
        setShowModal(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            // For update, use POST with _method spoofing
            post(`/admin/investasi/peluang/${editingId}`, {
                forceFormData: true,
                onSuccess: () => { setShowModal(false); reset(); },
            });
        } else {
            post('/admin/investasi/peluang', {
                forceFormData: true,
                onSuccess: () => { setShowModal(false); reset(); },
            });
        }
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/investasi/peluang/${id}`, {
            onSuccess: () => setDeleteConfirm(null),
        });
    };

    const statusColors: Record<string, string> = {
        tersedia: 'bg-green-100 text-green-700',
        proses: 'bg-yellow-100 text-yellow-700',
        terealisasi: 'bg-blue-100 text-blue-700',
    };

    return (
        <AdminLayout title="Kelola Peluang Investasi" currentPage="peluang">
            <Head title="Kelola Peluang Investasi - Admin" />

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Peluang Investasi</h2>
                    <p className="text-sm text-slate-500">{peluangs.length} data tersedia</p>
                </div>
                <button
                    onClick={openCreate}
                    className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/30 hover:from-sky-600 hover:to-blue-700"
                >
                    <Plus className="h-4 w-4" />
                    Tambah Data
                </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Gambar</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Judul</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">KBU</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Tahun</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Sektor</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Nilai</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">IRR</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Status</th>
                                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {peluangs.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="px-4 py-3">
                                        {item.gambar ? (
                                            <img
                                                src={`/storage/${item.gambar}`}
                                                alt={item.judul}
                                                className="h-12 w-16 rounded object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-12 w-16 items-center justify-center rounded bg-slate-100">
                                                <Building2 className="h-6 w-6 text-slate-400" />
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <p className="font-medium text-slate-800">{item.judul}</p>
                                        <p className="text-sm text-slate-400">{item.lokasi}</p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <p className="text-sm text-slate-600">{item.kbu || '-'}</p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <p className="text-sm text-slate-600">{item.tahun || '-'}</p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-600">
                                            {item.sektor}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm font-medium text-[#0ea5e9]">
                                        {item.nilai_investasi ? formatRupiah(item.nilai_investasi) : '-'}
                                    </td>
                                    <td className="px-4 py-3">
                                        <p className="text-sm font-medium text-slate-700">
                                            {item.irr ? `${item.irr}%` : '-'}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusColors[item.status]}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => openEdit(item)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-[#0ea5e9]">
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button onClick={() => setDeleteConfirm(item.id)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500">
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {peluangs.length === 0 && (
                    <div className="py-12 text-center">
                        <TrendingUp className="mx-auto mb-4 h-12 w-12 text-slate-300" />
                        <p className="text-slate-500">Belum ada data peluang investasi</p>
                    </div>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <h2 className="text-lg font-bold text-slate-800">{editingId ? 'Edit' : 'Tambah'} Peluang Investasi</h2>
                            <button onClick={() => setShowModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Judul <span className="text-red-500">*</span></label>
                                    <input type="text" value={data.judul} onChange={(e) => setData('judul', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" required />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">KBU (Kegiatan Berusaha Utama)</label>
                                    <input type="text" value={data.kbu} onChange={(e) => setData('kbu', e.target.value)} placeholder="Contoh: 38 - Pengumpulan, Treatment..." className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Tahun</label>
                                    <input type="number" value={data.tahun} onChange={(e) => setData('tahun', e.target.value)} placeholder="2023" min="2000" max="2100" className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Sektor</label>
                                    <select value={data.sektor} onChange={(e) => setData('sektor', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 capitalize focus:border-[#0ea5e9] focus:outline-none">
                                        {sektorOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Status</label>
                                    <select value={data.status} onChange={(e) => setData('status', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 capitalize focus:border-[#0ea5e9] focus:outline-none">
                                        {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Nilai Investasi (Rp)</label>
                                    <input type="number" value={data.nilai_investasi} onChange={(e) => setData('nilai_investasi', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">IRR (%)</label>
                                    <input type="number" step="0.01" value={data.irr} onChange={(e) => setData('irr', e.target.value)} placeholder="13.70" className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">NPV (Rp)</label>
                                    <input type="number" value={data.npv} onChange={(e) => setData('npv', e.target.value)} placeholder="418520000000" className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Payback Period (tahun)</label>
                                    <input type="number" step="0.01" value={data.payback_period} onChange={(e) => setData('payback_period', e.target.value)} placeholder="10.11" className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Luas Lahan (Ha)</label>
                                    <input type="number" step="any" value={data.luas_lahan} onChange={(e) => setData('luas_lahan', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Lokasi <span className="text-red-500">*</span></label>
                                    <input type="text" value={data.lokasi} onChange={(e) => setData('lokasi', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" required />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Latitude</label>
                                    <input type="number" step="any" value={data.latitude} onChange={(e) => setData('latitude', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Longitude</label>
                                    <input type="number" step="any" value={data.longitude} onChange={(e) => setData('longitude', e.target.value)} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Deskripsi <span className="text-red-500">*</span></label>
                                    <textarea value={data.deskripsi} onChange={(e) => setData('deskripsi', e.target.value)} rows={3} className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" required />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Deskripsi Lengkap</label>
                                    <textarea value={data.deskripsi_lengkap} onChange={(e) => setData('deskripsi_lengkap', e.target.value)} rows={5} placeholder="Deskripsi detail untuk halaman detail peluang investasi..." className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none" />
                                    <p className="mt-1 text-xs text-slate-500">Deskripsi lengkap akan ditampilkan di halaman detail</p>
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Gambar</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                                setData('gambar', e.target.files[0]);
                                            }
                                        }}
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 focus:border-[#0ea5e9] focus:outline-none"
                                    />
                                    <p className="mt-1 text-xs text-slate-500">Format: JPG, PNG, max 2MB</p>
                                </div>
                            </div>
                            <div className="mt-6 flex justify-end gap-3">
                                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50">Batal</button>
                                <button type="submit" disabled={processing} className="rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-2 text-sm font-medium text-white hover:from-sky-600 hover:to-blue-700 disabled:opacity-50">
                                    {processing ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )
            }

            {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center">
                        <Trash2 className="mx-auto mb-4 h-12 w-12 text-red-500" />
                        <h3 className="mb-2 text-lg font-bold text-slate-800">Hapus Data?</h3>
                        <p className="mb-6 text-sm text-slate-500">Data yang dihapus tidak dapat dikembalikan.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setDeleteConfirm(null)} className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50">Batal</button>
                            <button onClick={() => deleteConfirm && handleDelete(deleteConfirm)} className="flex-1 rounded-lg bg-red-500 py-2 text-sm font-medium text-white hover:bg-red-600">Hapus</button>
                        </div>
                    </div>
                </div>
            )
            }
        </AdminLayout >
    );
}
