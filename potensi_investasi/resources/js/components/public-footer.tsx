import { useTranslation } from '@/contexts/TranslationContext';
import { Mail, Phone } from 'lucide-react';

export default function PublicFooter() {
    const { t } = useTranslation();
    return (
        <footer className="bg-[#0c4a6e] py-12 text-white">
            <div className="mx-auto max-w-7xl px-4">
                <div className="grid gap-8 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                        <div className="mb-4 flex items-center gap-3">
                            <img
                                src="/img/logo_panjang_putih.png"
                                alt="Logo Kota Balikpapan"
                                className="h-16 w-auto object-contain"
                            />
                            {/* <div className="border-l border-white/30 pl-3">
                                <h4 className="font-bold">DPMPTSP Kota Balikpapan</h4>
                                <p className="text-sm text-slate-300">
                                    Dinas Penanaman Modal dan PTSP
                                </p>
                            </div> */}
                        </div>
                        <p className="mb-4 text-sm text-slate-300">
                            {t('footer.address')},
                            <br />
                            {t('footer.city')}
                            <br />
                            {t('footer.province')}
                        </p>
                    </div>
                    <div>
                        <h5 className="mb-4 font-semibold">{t('footer.links')}</h5>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li>
                                <a href="https://oss.go.id" target="_blank" rel="noopener" className="hover:text-white">
                                    OSS (Online Single Submission)
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">SPONTAN</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">SIM-BG</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">IMTN</a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="mb-4 font-semibold">{t('footer.contact')}</h5>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                0542 - 8512311
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                dpmpt@balikpapan.go.id
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-white/10 pt-8 text-center text-sm text-slate-400">
                    {t('footer.copyright')}
                </div>
            </div>
        </footer>
    );
}
