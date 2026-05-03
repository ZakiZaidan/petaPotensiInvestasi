import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import {
    Building2,
    Edit,
    GraduationCap,
    HeartPulse,
    Hotel,
    Palmtree,
    Plane,
    Plus,
    Ship,
    Trash2,
    X,
} from 'lucide-react';
import { useState } from 'react';

type Infrastruktur = {
    id: number;
    nama: string;
    kategori: string;
    sub_kategori: string | null;
    alamat: string | null;
    latitude: number;
    longitude: number;
    kecamatan_id: number | null;
    kecamatan_nama: string | null;
    telepon: string | null;
    website: string | null;
    deskripsi: string | null;
};

type Kecamatan = {
    id: number;
    nama: string;
};

type Props = {
    infrastrukturs: Infrastruktur[];
    kecamatans: Kecamatan[];
};

const kategoriOptions = [
    { value: 'bandara', label: 'Bandara', icon: <Plane className="h-4 w-4" /> },
    { value: 'hotel', label: 'Hotel', icon: <Hotel className="h-4 w-4" /> },
    { value: 'pariwisata', label: 'Pariwisata', icon: <Palmtree className="h-4 w-4" /> },
    { value: 'pelabuhan', label: 'Pelabuhan', icon: <Ship className="h-4 w-4" /> },
    { value: 'pendidikan', label: 'Pendidikan', icon: <GraduationCap className="h-4 w-4" /> },
    { value: 'rumah_sakit', label: 'Rumah Sakit', icon: <HeartPulse className="h-4 w-4" /> },
];

const emptyForm = {
    nama: '',
    kategori: 'hotel',
    sub_kategori: '',
    alamat: '',
    latitude: '',
    longitude: '',
    kecamatan_id: '',
    telepon: '',
    website: '',
    deskripsi: '',
    gambar: null as File | null,
    _method: '' as string,
};

export default function InfrastrukturIndex({ infrastrukturs, kecamatans }: Props) {
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm(emptyForm);

    const openCreate = () => {
        reset();
        setEditingId(null);
        setShowModal(true);
    };

    const openEdit = (item: Infrastruktur) => {
        setData({
            nama: item.nama,
            kategori: item.kategori,
            sub_kategori: item.sub_kategori || '',
            alamat: item.alamat || '',
            latitude: String(item.latitude),
            longitude: String(item.longitude),
            kecamatan_id: item.kecamatan_id ? String(item.kecamatan_id) : '',
            telepon: item.telepon || '',
            website: item.website || '',
            deskripsi: item.deskripsi || '',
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
            post(`/admin/investasi/infrastruktur/${editingId}`, {
                forceFormData: true,
                onSuccess: () => {
                    setShowModal(false);
                    reset();
                },
            });
        } else {
            post('/admin/investasi/infrastruktur', {
                forceFormData: true,
                onSuccess: () => {
                    setShowModal(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (id: number) => {
        router.delete(`/admin/investasi/infrastruktur/${id}`, {
            onSuccess: () => setDeleteConfirm(null),
        });
    };

    return (
        <AdminLayout title="Kelola Infrastruktur" currentPage="infrastruktur">
            <Head title="Kelola Infrastruktur - Admin" />

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Infrastruktur</h2>
                    <p className="text-sm text-slate-500">{infrastrukturs.length} data tersedia</p>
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
                <table className="w-full">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                Nama
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                Kategori
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                Kecamatan
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                Koordinat
                            </th>
                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                                Aksi
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {infrastrukturs.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                                <td className="px-4 py-3">
                                    <div>
                                        <p className="font-medium text-slate-800">{item.nama}</p>
                                        {item.sub_kategori && (
                                            <p className="text-sm text-slate-400">{item.sub_kategori}</p>
                                        )}
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-900">
                                        {item.kategori.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-sm text-slate-900">
                                    {item.kecamatan_nama || '-'}
                                </td>
                                <td className="px-4 py-3 text-sm text-slate-500">
                                    {item.latitude && item.longitude
                                        ? `${Number(item.latitude).toFixed(4)}, ${Number(item.longitude).toFixed(4)}`
                                        : '-'}
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => openEdit(item)}
                                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-[#0ea5e9]"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => setDeleteConfirm(item.id)}
                                            className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {infrastrukturs.length === 0 && (
                    <div className="py-12 text-center">
                        <Building2 className="mx-auto mb-4 h-12 w-12 text-slate-300" />
                        <p className="text-slate-500">Belum ada data infrastruktur</p>
                    </div>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <h2 className="text-lg font-bold text-slate-800">
                                {editingId ? 'Edit Infrastruktur' : 'Tambah Infrastruktur'}
                            </h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-900">
                                        Nama <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={data.nama}
                                        onChange={(e) => setData('nama', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                        required
                                    />
                                    {errors.nama && <p className="mt-1 text-xs text-red-500">{errors.nama}</p>}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">
                                        Kategori <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={data.kategori}
                                        onChange={(e) => setData('kategori', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                    >
                                        {kategoriOptions.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">
                                        Sub Kategori
                                    </label>
                                    <input
                                        type="text"
                                        value={data.sub_kategori}
                                        onChange={(e) => setData('sub_kategori', e.target.value)}
                                        placeholder="Cth: Bintang 5, Tipe A"
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">
                                        Latitude <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        step="any"
                                        value={data.latitude}
                                        onChange={(e) => setData('latitude', e.target.value)}
                                        placeholder="-1.2654"
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">
                                        Longitude <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        step="any"
                                        value={data.longitude}
                                        onChange={(e) => setData('longitude', e.target.value)}
                                        placeholder="116.8291"
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Kecamatan</label>
                                    <select
                                        value={data.kecamatan_id}
                                        onChange={(e) => setData('kecamatan_id', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                    >
                                        <option value="">Pilih Kecamatan</option>
                                        {kecamatans.map((kec) => (
                                            <option key={kec.id} value={kec.id}>
                                                {kec.nama}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Telepon</label>
                                    <input
                                        type="text"
                                        value={data.telepon}
                                        onChange={(e) => setData('telepon', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-900">Alamat</label>
                                    <textarea
                                        value={data.alamat}
                                        onChange={(e) => setData('alamat', e.target.value)}
                                        rows={2}
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                    />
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
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none"
                                    />
                                    <p className="mt-1 text-xs text-slate-500">Format: JPG, PNG, max 2MB</p>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-2 text-sm font-medium text-white hover:from-sky-600 hover:to-blue-700 disabled:opacity-50"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center">
                        <Trash2 className="mx-auto mb-4 h-12 w-12 text-red-500" />
                        <h3 className="mb-2 text-lg font-bold text-slate-800">Hapus Data?</h3>
                        <p className="mb-6 text-sm text-slate-500">
                            Data yang dihapus tidak dapat dikembalikan.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
                            >
                                Batal
                            </button>
                            <button
                                onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
                                className="flex-1 rounded-lg bg-red-500 py-2 text-sm font-medium text-white hover:bg-red-600"
                            >
                                Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
