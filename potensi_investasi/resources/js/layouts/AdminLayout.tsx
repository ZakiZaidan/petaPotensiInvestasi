import { Link } from '@inertiajs/react';
import { ReactNode, useState } from 'react';
import {
    LayoutDashboard,
    Building2,
    Lightbulb,
    FileText,
    BarChart3,
    MapPin,
    Menu,
    X,
    LogOut,
    Map,
    Home,
    Bot,
    MessageSquare,
} from 'lucide-react';

interface AdminLayoutProps {
    children: ReactNode;
    title: string;
    currentPage?: string;
}

export default function AdminLayout({ children, title, currentPage = 'dashboard' }: AdminLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/investasi', key: 'dashboard' },
        { name: 'Infrastruktur', icon: Building2, href: '/admin/investasi/infrastruktur', key: 'infrastruktur' },
        { name: 'Peluang Investasi', icon: Lightbulb, href: '/admin/investasi/peluang', key: 'peluang' },
        { name: 'Regulasi', icon: FileText, href: '/admin/investasi/regulasi', key: 'regulasi' },
        { name: 'Statistik', icon: BarChart3, href: '/admin/investasi/statistik', key: 'statistik' },
        { name: 'Kecamatan', icon: MapPin, href: '/admin/investasi/kecamatan', key: 'kecamatan' },
        { name: 'Pesan Kontak', icon: MessageSquare, href: '/admin/investasi/messages', key: 'messages' },
        { name: 'Training Chatbot', icon: Bot, href: '/admin/investasi/chatbot/training', key: 'chatbot' },
    ];

    const sidebarStyle = {
        display: 'flex',
        flexDirection: 'column' as const,
        background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
        borderRight: '1px solid #334155',
    };

    return (
        <div className="flex h-screen" style={{ backgroundColor: '#f8fafc' }}>
            {/* Sidebar - Desktop (width: 240px / 15rem) */}
            <aside
                className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0"
                style={{ ...sidebarStyle, width: '240px' }}
            >
                {/* Logo */}
                <div className="flex h-16 shrink-0 items-center px-4" style={{ borderBottom: '1px solid #334155' }}>
                    <div className="flex items-center gap-2">
                        <div
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-lg"
                            style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)' }}
                        >
                            <LayoutDashboard className="h-5 w-5" style={{ color: '#ffffff' }} />
                        </div>
                        <div className="min-w-0">
                            <h1 className="truncate text-sm font-bold" style={{ color: '#ffffff' }}>Admin Panel</h1>
                            <p className="truncate text-xs" style={{ color: '#94a3b8' }}>Investasi BPP</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.key;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="group flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium transition-all"
                                style={isActive ? {
                                    background: 'linear-gradient(90deg, #0ea5e9 0%, #2563eb 100%)',
                                    color: '#ffffff',
                                    boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.3)',
                                } : {
                                    color: '#cbd5e1',
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = '#1e293b';
                                        e.currentTarget.style.color = '#ffffff';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive) {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                        e.currentTarget.style.color = '#cbd5e1';
                                    }
                                }}
                            >
                                <Icon className="h-4 w-4 shrink-0" />
                                <span className="truncate">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Quick Links */}
                <div className="shrink-0 px-2 py-3" style={{ borderTop: '1px solid #334155' }}>
                    <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider" style={{ color: '#64748b' }}>
                        Quick Links
                    </p>
                    <div className="space-y-1">
                        <Link
                            href="/investasi"
                            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors"
                            style={{ color: '#cbd5e1' }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#1e293b';
                                e.currentTarget.style.color = '#ffffff';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.color = '#cbd5e1';
                            }}
                        >
                            <Home className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">Portal Investasi</span>
                        </Link>
                        <Link
                            href="/investasi/peta"
                            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors"
                            style={{ color: '#cbd5e1' }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#1e293b';
                                e.currentTarget.style.color = '#ffffff';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.color = '#cbd5e1';
                            }}
                        >
                            <Map className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">Peta Interaktif</span>
                        </Link>
                    </div>
                </div>

                {/* User Section */}
                <div className="shrink-0 px-2 py-3" style={{ borderTop: '1px solid #334155' }}>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium transition-colors"
                        style={{ color: '#cbd5e1' }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                            e.currentTarget.style.color = '#f87171';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = '#cbd5e1';
                        }}
                    >
                        <LogOut className="h-4 w-4 shrink-0" />
                        <span className="truncate">Logout</span>
                    </Link>
                </div>
            </aside>

            {/* Sidebar - Mobile */}
            {sidebarOpen && (
                <>
                    {/* Overlay */}
                    <div
                        className="fixed inset-0 z-40 lg:hidden"
                        style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(4px)' }}
                        onClick={() => setSidebarOpen(false)}
                    />

                    {/* Mobile Sidebar */}
                    <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col lg:hidden" style={sidebarStyle}>
                        {/* Logo */}
                        <div className="flex h-16 shrink-0 items-center justify-between px-4" style={{ borderBottom: '1px solid #334155' }}>
                            <div className="flex items-center gap-2">
                                <div
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-lg"
                                    style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)' }}
                                >
                                    <LayoutDashboard className="h-5 w-5" style={{ color: '#ffffff' }} />
                                </div>
                                <div>
                                    <h1 className="text-sm font-bold" style={{ color: '#ffffff' }}>Admin Panel</h1>
                                    <p className="text-xs" style={{ color: '#94a3b8' }}>Investasi BPP</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSidebarOpen(false)}
                                style={{ color: '#94a3b8' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Navigation - Mobile */}
                        <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4">
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = currentPage === item.key;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="group flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium transition-all"
                                        style={isActive ? {
                                            background: 'linear-gradient(90deg, #0ea5e9 0%, #2563eb 100%)',
                                            color: '#ffffff',
                                            boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.3)',
                                        } : {
                                            color: '#cbd5e1',
                                        }}
                                        onClick={() => setSidebarOpen(false)}
                                    >
                                        <Icon className="h-4 w-4 shrink-0" />
                                        <span>{item.name}</span>
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Quick Links & Logout - Mobile */}
                        <div className="shrink-0 px-2 py-3" style={{ borderTop: '1px solid #334155' }}>
                            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider" style={{ color: '#64748b' }}>
                                Quick Links
                            </p>
                            <div className="space-y-1">
                                <Link href="/investasi" className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs" style={{ color: '#cbd5e1' }} onClick={() => setSidebarOpen(false)}>
                                    <Home className="h-3.5 w-3.5" />
                                    <span>Portal Investasi</span>
                                </Link>
                                <Link href="/investasi/peta" className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs" style={{ color: '#cbd5e1' }} onClick={() => setSidebarOpen(false)}>
                                    <Map className="h-3.5 w-3.5" />
                                    <span>Peta Interaktif</span>
                                </Link>
                            </div>
                        </div>

                        <div className="shrink-0 px-2 py-3" style={{ borderTop: '1px solid #334155' }}>
                            <Link href="/logout" method="post" as="button" className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium" style={{ color: '#cbd5e1' }}>
                                <LogOut className="h-4 w-4" />
                                <span>Logout</span>
                            </Link>
                        </div>
                    </aside>
                </>
            )}

            {/* Main Content */}
            <div className="flex flex-1 flex-col" style={{ marginLeft: '0' }}>
                {/* Spacer for fixed sidebar on desktop */}
                <div className="hidden lg:block" style={{ width: '240px', flexShrink: 0 }} />

                <div className="flex min-h-screen flex-1 flex-col lg:ml-60">
                    {/* Top Bar */}
                    <header
                        className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between px-6 shadow-sm"
                        style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}
                    >
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden"
                                style={{ color: '#475569' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#0f172a'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#475569'}
                            >
                                <Menu className="h-6 w-6" />
                            </button>
                            <div>
                                <h2 className="text-xl font-bold" style={{ color: '#0f172a' }}>{title}</h2>
                                <p className="text-sm" style={{ color: '#64748b' }}>Kelola data infrastruktur dan investasi</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden text-right sm:block">
                                <p className="text-sm font-medium" style={{ color: '#0f172a' }}>Admin User</p>
                                <p className="text-xs" style={{ color: '#64748b' }}>Administrator</p>
                            </div>
                            <div
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold shadow-lg"
                                style={{
                                    background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
                                    color: '#ffffff'
                                }}
                            >
                                A
                            </div>
                        </div>
                    </header>

                    {/* Main Content Area */}
                    <main className="flex-1 overflow-y-auto p-6">{children}</main>
                </div>
            </div>
        </div>
    );
}
