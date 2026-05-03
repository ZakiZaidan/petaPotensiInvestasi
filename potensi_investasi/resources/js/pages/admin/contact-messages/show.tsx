import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import { useState } from 'react';
import {
    ArrowLeft,
    User,
    Mail,
    Calendar,
    MessageSquare,
    MailOpen,
    Trash2,
    Copy,
    Check,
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
    message: ContactMessage;
}

export default function ContactMessageShow({ message }: Props) {
    const [deleteConfirm, setDeleteConfirm] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleDelete = () => {
        router.delete(`/admin/investasi/messages/${message.id}`, {
            onSuccess: () => {
                router.visit('/admin/investasi/messages');
            },
        });
    };

    const markAsUnread = () => {
        router.patch(`/admin/investasi/messages/${message.id}/unread`);
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(message.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy email:', err);
        }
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
        <AdminLayout title="Detail Pesan" currentPage="messages">
            <Head title={`Pesan dari ${message.nama_lengkap} - Admin`} />

            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/investasi/messages"
                            className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Kembali
                        </Link>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900">Detail Pesan</h2>
                            <p className="text-sm text-slate-500">
                                {message.is_read ? 'Sudah dibaca' : 'Belum dibaca'}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {message.is_read && (
                            <button
                                onClick={markAsUnread}
                                className="flex items-center gap-2 rounded-lg bg-orange-100 px-3 py-2 text-sm font-medium text-orange-700 hover:bg-orange-200 transition-colors"
                            >
                                <Mail className="h-4 w-4" />
                                Tandai Belum Dibaca
                            </button>
                        )}
                        <button
                            onClick={() => setDeleteConfirm(true)}
                            className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200 transition-colors"
                        >
                            <Trash2 className="h-4 w-4" />
                            Hapus
                        </button>
                    </div>
                </div>
            </div>

            {/* Message Content */}
            <div className="rounded-xl bg-white shadow-sm">
                {/* Message Header */}
                <div className="border-b border-slate-200 p-6">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <div className="mb-4 flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                                    <User className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900">
                                        {message.nama_lengkap}
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={copyEmail}
                                            className="flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900 transition-colors"
                                        >
                                            <Mail className="h-4 w-4" />
                                            {message.email}
                                            {copied ? (
                                                <Check className="h-3 w-3 text-green-600" />
                                            ) : (
                                                <Copy className="h-3 w-3" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <h2 className="mb-3 text-xl font-bold text-slate-900">
                                {message.subjek}
                            </h2>

                            <div className="flex items-center gap-4 text-sm text-slate-500">
                                <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    <span>Dikirim {formatDate(message.created_at)}</span>
                                </div>
                                {message.is_read && message.read_at && (
                                    <div className="flex items-center gap-1">
                                        <MailOpen className="h-4 w-4" />
                                        <span>Dibaca {formatDate(message.read_at)}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {!message.is_read && (
                            <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700">
                                Baru
                            </span>
                        )}
                    </div>
                </div>

                {/* Message Body */}
                <div className="p-6">
                    <div className="flex items-start gap-3">
                        <MessageSquare className="mt-1 h-5 w-5 text-slate-400 flex-shrink-0" />
                        <div className="flex-1">
                            <h4 className="mb-3 font-medium text-slate-900">Pesan:</h4>
                            <div className="prose prose-slate max-w-none">
                                <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">
                                    {message.pesan}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Message Footer */}
                <div className="border-t border-slate-200 bg-slate-50 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-slate-500">
                            ID Pesan: #{message.id}
                        </div>
                        <div className="text-sm text-slate-500">
                            {message.is_read ? (
                                <span className="flex items-center gap-1 text-green-600">
                                    <MailOpen className="h-4 w-4" />
                                    Sudah dibaca
                                </span>
                            ) : (
                                <span className="flex items-center gap-1 text-orange-600">
                                    <Mail className="h-4 w-4" />
                                    Belum dibaca
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 rounded-xl bg-blue-50 p-6">
                <h4 className="mb-3 font-medium text-slate-900">Tindakan Cepat</h4>
                <div className="flex flex-wrap gap-3">
                    <a
                        href={`mailto:${message.email}?subject=Re: ${message.subjek}`}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                    >
                        <Mail className="h-4 w-4" />
                        Balas via Email
                    </a>
                    <button
                        onClick={copyEmail}
                        className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors border border-slate-200"
                    >
                        {copied ? (
                            <>
                                <Check className="h-4 w-4 text-green-600" />
                                Email Disalin
                            </>
                        ) : (
                            <>
                                <Copy className="h-4 w-4" />
                                Salin Email
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <h3 className="mb-4 text-lg font-semibold text-slate-900">
                            Hapus Pesan
                        </h3>
                        <p className="mb-6 text-slate-600">
                            Apakah Anda yakin ingin menghapus pesan dari{' '}
                            <strong>{message.nama_lengkap}</strong>? Tindakan ini tidak dapat dibatalkan.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setDeleteConfirm(false)}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleDelete}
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