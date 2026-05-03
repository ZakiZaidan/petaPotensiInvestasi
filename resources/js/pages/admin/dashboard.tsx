import { Head } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import {
    Building2,
    Lightbulb,
    FileText,
    BarChart3,
    MapPin,
    MessageSquare,
} from 'lucide-react';

interface Props {
    counts: {
        infrastruktur: number;
        peluang: number;
        regulasi: number;
        statistik: number;
        kecamatan: number;
        messages: number;
        unread_messages: number;
    };
}

export default function AdminDashboard({ counts }: Props) {
    const {
        infrastruktur = 0,
        peluang = 0,
        regulasi = 0,
        statistik = 0,
        kecamatan = 0,
        messages = 0,
        unread_messages = 0,
    } = counts || {};
    const stats = [
        { name: 'Infrastruktur', value: infrastruktur, icon: Building2, color: 'bg-blue-500', lightColor: 'bg-blue-50', textColor: 'text-blue-600', href: '/admin/investasi/infrastruktur' },
        { name: 'Peluang Investasi', value: peluang, icon: Lightbulb, color: 'bg-emerald-500', lightColor: 'bg-emerald-50', textColor: 'text-emerald-600', href: '/admin/investasi/peluang' },
        { name: 'Regulasi', value: regulasi, icon: FileText, color: 'bg-purple-500', lightColor: 'bg-purple-50', textColor: 'text-purple-600', href: '/admin/investasi/regulasi' },
        { name: 'Statistik', value: statistik, icon: BarChart3, color: 'bg-amber-500', lightColor: 'bg-amber-50', textColor: 'text-amber-600', href: '/admin/investasi/statistik' },
        { name: 'Kecamatan', value: kecamatan, icon: MapPin, color: 'bg-rose-500', lightColor: 'bg-rose-50', textColor: 'text-rose-600', href: '/admin/investasi/kecamatan' },
        { name: 'Pesan Kontak', value: messages, icon: MessageSquare, color: 'bg-indigo-500', lightColor: 'bg-indigo-50', textColor: 'text-indigo-600', href: '/admin/investasi/messages', badge: unread_messages > 0 ? unread_messages : null },
    ];

    return (
        <AdminLayout title="Dashboard" currentPage="dashboard">
            <Head title="Admin Dashboard - Investasi Portal" />

            <div className="mb-8">
                <h3 className="mb-4 text-lg font-semibold text-slate-900">Ringkasan Data</h3>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={stat.name}
                                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-slate-600">{stat.name}</p>
                                        <p className="mt-2 text-3xl font-bold text-slate-900">{stat.value}</p>
                                    </div>
                                    <div className={`relative rounded-lg ${stat.lightColor} p-3`}>
                                        <Icon className={`h-6 w-6 ${stat.textColor}`} />
                                        {stat.badge && (
                                            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                                                {stat.badge}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className={`absolute bottom-0 left-0 h-1 w-full ${stat.color}`} />
                            </div>
                        );
                    })}
                </div>
            </div>

            <div>
                <h3 className="mb-4 text-lg font-semibold text-slate-900">Kelola Data</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <a
                                key={stat.name}
                                href={stat.href}
                                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-sky-300 hover:shadow-lg"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 p-3 transition-all group-hover:from-sky-100 group-hover:to-blue-100">
                                        <Icon className="h-6 w-6 text-slate-600 transition-colors group-hover:text-sky-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-slate-900 group-hover:text-sky-600">
                                            {stat.name}
                                        </h4>
                                        <p className="mt-1 text-sm text-slate-500">
                                            {stat.value} data tersedia
                                        </p>
                                    </div>
                                </div>
                                <div className="absolute right-6 top-6 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-sky-500">
                                    →
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>
        </AdminLayout>
    );
}
