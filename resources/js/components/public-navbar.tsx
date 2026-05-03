import { Link } from '@inertiajs/react';
import { useTranslation } from '@/contexts/TranslationContext';
import LanguageSwitcher from '@/components/language-switcher';
import { Mail, Phone } from 'lucide-react';

type PublicNavbarProps = {
    activeRoute?: string;
};

export default function PublicNavbar({ activeRoute = '/investasi' }: PublicNavbarProps) {
    const { t } = useTranslation();

    const navItems = [
        { name: t('navbar.home'), href: '/investasi' },
        { name: t('navbar.profile'), href: '/investasi/profil-daerah' },
        { name: t('navbar.opportunities'), href: '/investasi/peluang' },
        { name: t('navbar.infrastructure'), href: '/investasi/infrastruktur' },
        { name: t('navbar.regulations'), href: '/investasi/regulasi' },
        { name: t('navbar.contact'), href: '/investasi/kontak' },
    ];

    return (
        <>
            {/* Top Bar */}
            <div className="bg-[#0c4a6e] text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {t('topbar.phone')}
                        </span>
                        <span className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {t('topbar.email')}
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <LanguageSwitcher />
                    </div>
                </div>
            </div>

            {/* Header Navigation */}
            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-gradient-to-br from-[#0c4a6e] to-[#075985] p-2">
                            <img
                                src="/img/logo_panjang_putih.png"
                                alt="Logo Kota Balikpapan"
                                className="h-10 w-auto object-contain"
                            />
                        </div>
                    </div>
                    <nav className="hidden items-center gap-1 md:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${activeRoute === item.href
                                        ? 'bg-[#0ea5e9] text-white'
                                        : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>
        </>
    );
}
