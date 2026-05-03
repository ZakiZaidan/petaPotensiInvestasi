import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import { useState } from 'react';
import {
    MessageSquare,
    Mail,
    MailOpen,
    Eye,
    Trash2,
    Calendar,
    User,
    Filter,
    Search,
} from 'lucide-react';

interface ContactMessage {
    id: number;
    nama_lengkap: string;
    email: string;
    subjek: string;
    pesan: string;
    is_read: boolean;
    read_at: string | null;
    created_at: string;
}

interface Props {
    messages: {
        data: ContactMessage[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    stats: {
        total: number;
        unread: number;
        read: number;
    };
}

export default function ContactMessagesIndex({ messages, stats }: Props) {
    const [filter, setFilter] = useState<'all' | 'read' | 'unread'>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

    const handleDelete = (id: number) => {
        router.delete(`/admin/investasi/messages/${id}`, {
            onSuccess: () => setDeleteConfirm(null),
        });
    };

    const markAsRead = (id: number) => {
        router.patch(`/admin/investasi/messages/${id}/read`);
    };

    const markAsUnread = (id: number) => {
        router.patch(`/admin/investasi/messages/${id}/unread`);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <AdminLayout title="Pesan Kontak" currentPage="messages">
            <Head title="Pesan Kontak - Admin" />

            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">Pesan Kontak</h2>
                        <p className="text-sm text-slate-500">
                            Kelola pesan dari pengunjung website
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="mb-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <div className="flex items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                            <MessageSquare className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-slate-600">Total Pesan</p>
                            <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <div className="flex items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                            <Mail className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-slate-600">Belum Dibaca</p>
                            <p className="text-2xl font-bold text-slate-900">{stats.unread}</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <div className="flex items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                            <MailOpen className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-slate-600">Sudah Dibaca</p>
                            <p className="text-2xl font-bold text-slate-900">{stats.read}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                            filter === 'all'
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                    >
                        Semua ({stats.total})
                    </button>
                    <button
                        onClick={() => setFilter('unread')}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                            filter === 'unread'
                                ? 'bg-orange-600 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                    >
                        Belum Dibaca ({stats.unread})
                    </button>
                    <button
                        onClick={() => setFilter('read')}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                            filter === 'read'
                                ? 'bg-green-600 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                    >
                        Sudah Dibaca ({stats.read})
                    </button>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Cari pesan..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 pl-10 pr-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>

            {/* Messages List */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                {messages.data.length === 0 ? (
                    <div className="p-12 text-center">
                        <MessageSquare className="mx-auto mb-4 h-16 w-16 text-slate-300" />
                        <h3 className="mb-2 text-lg font-medium text-slate-900">Belum ada pesan</h3>
                        <p className="text-slate-500">Pesan dari pengunjung akan muncul di sini</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-200">
                        {messages.data.map((message) => (
                            <div
                                key={message.id}
                                className={`p-6 transition-colors hover:bg-slate-50 ${
                                    !message.is_read ? 'bg-blue-50/50' : ''
                                }`}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="flex items-center gap-2">
                                                <User className="h-4 w-4 text-slate-400" />
                                                <span className="font-medium text-slate-900">
                                                    {message.nama_lengkap}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Mail className="h-4 w-4 text-slate-400" />
                                                <span className="text-sm text-slate-600">
                                                    {message.email}
                                                </span>
                                            </div>
                                            {!message.is_read && (
                                                <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-700">
                                                    Baru
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="mb-2 font-semibold text-slate-900">
                                            {message.subjek}
                                        </h3>

                                        <p className="mb-3 text-sm text-slate-600 line-clamp-2">
                                            {message.pesan}
                                        </p>

                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <Calendar className="h-3 w-3" />
                                            <span>{formatDate(message.created_at)}</span>
                                            {message.is_read && message.read_at && (
                                                <>
                                                    <span>•</span>
                                                    <span>Dibaca {formatDate(message.read_at)}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 ml-4">
                                        <Link
                                            href={`/admin/investasi/messages/${message.id}`}
                                            className="rounded-lg bg-blue-100 p-2 text-blue-600 hover:bg-blue-200 transition-colors"
                                            title="Lihat detail"
                                        >
                                            <Eye className="h-4 w-4" />
                                        </Link>

                                        {message.is_read ? (
                                            <button
                                                onClick={() => markAsUnread(message.id)}
                                                className="rounded-lg bg-orange-100 p-2 text-orange-600 hover:bg-orange-200 transition-colors"
                                                title="Tandai belum dibaca"
                                            >
                                                <Mail className="h-4 w-4" />
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => markAsRead(message.id)}
                                                className="rounded-lg bg-green-100 p-2 text-green-600 hover:bg-green-200 transition-colors"
                                                title="Tandai sudah dibaca"
                                            >
                                                <MailOpen className="h-4 w-4" />
                                            </button>
                                        )}

                                        <button
                                            onClick={() => setDeleteConfirm(message.id)}
                                            className="rounded-lg bg-red-100 p-2 text-red-600 hover:bg-red-200 transition-colors"
                                            title="Hapus pesan"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Pagination */}
            {messages.last_page > 1 && (
                <div className="mt-6 flex items-center justify-between">
                    <div className="text-sm text-slate-600">
                        Menampilkan {messages.from} - {messages.to} dari {messages.total} pesan
                    </div>
                    <div className="flex gap-2">
                        {Array.from({ length: messages.last_page }, (_, i) => i + 1).map((page) => (
                            <Link
                                key={page}
                                href={`/admin/investasi/messages?page=${page}`}
                                className={`px-3 py-2 text-sm rounded-md ${
                                    page === messages.current_page
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                {page}
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <h3 className="mb-4 text-lg font-semibold text-slate-900">
                            Hapus Pesan
                        </h3>
                        <p className="mb-6 text-slate-600">
                            Apakah Anda yakin ingin menghapus pesan ini? Tindakan ini tidak dapat dibatalkan.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                Batal
                            </button>
                            <button
                                onClick={() => handleDelete(deleteConfirm)}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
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