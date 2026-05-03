import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import PublicNavbar from '@/components/public-navbar';
import PublicFooter from '@/components/public-footer';
import { useTranslation } from '@/contexts/TranslationContext';
import {
    Clock,
    Landmark,
    Mail,
    MapPin,
    Phone,
    Send,
    Globe,
    Facebook,
    Instagram,
    Twitter,
} from 'lucide-react';
import { useState } from 'react';
import Swal from 'sweetalert2';

export default function Kontak() {
    const { t } = useTranslation();
    const [submitted, setSubmitted] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        nama_lengkap: '',
        email: '',
        subjek: '',
        pesan: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        console.log('Form data being submitted:', data);
        
        post('/investasi/kontak', {
            forceFormData: true,
            onSuccess: (page) => {
                console.log('Success response:', page);
                console.log('Flash data:', page.props.flash);
                
                // Check if there's a success message from the server
                if ((page.props as any).flash?.success) {
                    // Show SweetAlert success message
                    Swal.fire({
                        html: `
                            <div style="text-align: center;">
                                <div style="
                                    width: 80px;
                                    height: 80px;
                                    border-radius: 50%;
                                    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                                    display: flex;
                                    align-items: center;
                                    justify-content: center;
                                    margin: 0 auto 20px;
                                    box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
                                ">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M20 6L9 17l-5-5"></path>
                                    </svg>
                                </div>
                                <h2 style="
                                    font-size: 1.5rem;
                                    font-weight: 700;
                                    color: #059669;
                                    margin: 0 0 10px 0;
                                ">Pesan Terkirim!</h2>
                                <p style="
                                    color: #64748b;
                                    margin: 0 0 10px 0;
                                    line-height: 1.5;
                                ">Terima kasih! Pesan Anda telah berhasil dikirim.</p>
                                <p style="
                                    color: #64748b;
                                    margin: 0;
                                    line-height: 1.5;
                                ">Segala masukan sangat berarti bagi kami.</p>
                            </div>
                        `,
                        showConfirmButton: true,
                        confirmButtonText: '✨ Tutup',
                        confirmButtonColor: '#10b981',
                        timer: 6000,
                        timerProgressBar: true,
                        allowOutsideClick: true,
                        allowEscapeKey: true,
                        showClass: {
                            popup: 'animate__animated animate__bounceIn animate__faster'
                        },
                        hideClass: {
                            popup: 'animate__animated animate__fadeOutUp animate__faster'
                        },
                        customClass: {
                            popup: 'swal-success-popup',
                            confirmButton: 'swal-success-button'
                        }
                    });
                    setSubmitted(true);
                    reset();
                } else {
                    // Fallback if no flash message
                    alert('Form submitted successfully but no flash message received');
                    setSubmitted(true);
                    reset();
                }
            },
            onError: (errors) => {
                console.log('Error response:', errors);
                
                // Show SweetAlert error message
                Swal.fire({
                    html: `
                        <div style="text-align: center;">
                            <div style="
                                width: 80px;
                                height: 80px;
                                border-radius: 50%;
                                background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                margin: 0 auto 20px;
                                box-shadow: 0 8px 25px rgba(239, 68, 68, 0.3);
                            ">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="15" y1="9" x2="9" y2="15"></line>
                                    <line x1="9" y1="9" x2="15" y2="15"></line>
                                </svg>
                            </div>
                            <h2 style="
                                font-size: 1.5rem;
                                font-weight: 700;
                                color: #dc2626;
                                margin: 0 0 10px 0;
                            ">Gagal Mengirim!</h2>
                            <p style="
                                color: #64748b;
                                margin: 0 0 10px 0;
                                line-height: 1.5;
                            ">Maaf, terjadi kesalahan saat mengirim pesan.</p>
                            <p style="
                                color: #64748b;
                                margin: 0;
                                line-height: 1.5;
                            ">Silakan periksa koneksi internet dan coba lagi.</p>
                        </div>
                    `,
                    showConfirmButton: true,
                    confirmButtonText: '🔄 Coba Lagi',
                    confirmButtonColor: '#ef4444',
                    allowOutsideClick: true,
                    showClass: {
                        popup: 'animate__animated animate__shakeX animate__faster'
                    },
                    hideClass: {
                        popup: 'animate__animated animate__fadeOutDown animate__faster'
                    },
                    customClass: {
                        popup: 'swal-error-popup',
                        confirmButton: 'swal-error-button'
                    }
                });
            },
            onFinish: () => {
                console.log('Request finished');
            }
        });
    };

    return (
        <>
            <Head title="Kontak Kami - Potensi Investasi Balikpapan">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=plus-jakarta-sans:400,500,600,700,800"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-slate-50 font-[Plus_Jakarta_Sans]">
                <PublicNavbar activeRoute="/investasi/kontak" />

                <main className="mx-auto max-w-7xl px-4 py-12">
                    <div className="grid gap-8 lg:grid-cols-2">
                        {/* Contact Info */}
                        <div>
                            <h2 className="mb-6 text-2xl font-bold text-slate-800">
                                {t('contact.info.title')}
                            </h2>

                            <div className="mb-8 space-y-4">
                                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0ea5e9]/10 text-[#0ea5e9]">
                                        <Landmark className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">
                                            {t('contact.info.office')}
                                        </h3>
                                        <p className="text-sm text-slate-500">
                                            {t('contact.info.fullName')}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">{t('contact.info.address')}</h3>
                                        <p className="text-sm text-slate-500">
                                            {t('contact.info.addressDetail')}
                                            <br />
                                            {t('contact.info.city')}
                                            <br />
                                            {t('contact.info.province')}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">{t('contact.info.phone')}</h3>
                                        <p className="text-sm text-slate-500">0542 - 8512311</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">{t('contact.info.email')}</h3>
                                        <p className="text-sm text-slate-500">dpmpt@balikpapan.go.id</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                        <Clock className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800">{t('contact.info.hours')}</h3>
                                        <p className="text-sm text-slate-500">
                                            {t('contact.info.weekdays')}
                                            <br />
                                            {t('contact.info.weekend')}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media */}
                            <h3 className="mb-4 font-bold text-slate-800">{t('contact.social')}</h3>
                            <div className="flex gap-3">
                                <a
                                    href="#"
                                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white transition-opacity hover:opacity-90"
                                >
                                    <Facebook className="h-5 w-5" />
                                </a>
                                <a
                                    href="#"
                                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white transition-opacity hover:opacity-90"
                                >
                                    <Instagram className="h-5 w-5" />
                                </a>
                                <a
                                    href="#"
                                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500 text-white transition-opacity hover:opacity-90"
                                >
                                    <Twitter className="h-5 w-5" />
                                </a>
                                <a
                                    href="https://balikpapan.go.id"
                                    target="_blank"
                                    rel="noopener"
                                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-white transition-opacity hover:opacity-90"
                                >
                                    <Globe className="h-5 w-5" />
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-6 text-xl font-bold text-slate-800">
                                {t('contact.form.title')}
                            </h2>

                            {submitted ? (
                                <div className="flex h-64 items-center justify-center text-center">
                                    <div>
                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                                            <Send className="h-8 w-8 text-emerald-600" />
                                        </div>
                                        <h3 className="mb-2 font-bold text-slate-800">
                                            {t('contact.form.success')}
                                        </h3>
                                        <p className="text-sm text-slate-500">
                                            {t('contact.form.successMessage')}
                                            <br />
                                            {t('contact.form.successMessage2')}
                                        </p>
                                        <button
                                            onClick={() => {
                                                setSubmitted(false);
                                                setData({ nama_lengkap: '', email: '', subjek: '', pesan: '' });
                                            }}
                                            className="mt-4 text-sm font-medium text-[#0ea5e9] hover:underline"
                                        >
                                            {t('contact.form.sendAnother')}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-900">
                                            {t('contact.form.name')}
                                        </label>
                                        <input
                                            type="text"
                                            value={data.nama_lengkap}
                                            onChange={(e) => setData('nama_lengkap', e.target.value)}
                                            required
                                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                        />
                                        {errors.nama_lengkap && <div className="mt-1 text-sm text-red-600">{errors.nama_lengkap}</div>}
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-900">
                                            {t('contact.form.email')}
                                        </label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                        />
                                        {errors.email && <div className="mt-1 text-sm text-red-600">{errors.email}</div>}
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-900">
                                            {t('contact.form.subject')}
                                        </label>
                                        <input
                                            type="text"
                                            value={data.subjek}
                                            onChange={(e) => setData('subjek', e.target.value)}
                                            required
                                            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                        />
                                        {errors.subjek && <div className="mt-1 text-sm text-red-600">{errors.subjek}</div>}
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-slate-900">
                                            {t('contact.form.message')}
                                        </label>
                                        <textarea
                                            value={data.pesan}
                                            onChange={(e) => setData('pesan', e.target.value)}
                                            required
                                            rows={4}
                                            className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]"
                                        />
                                        {errors.pesan && <div className="mt-1 text-sm text-red-600">{errors.pesan}</div>}
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#0369a1] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                                    >
                                        {processing ? (
                                            t('contact.form.sending')
                                        ) : (
                                            <>
                                                <Send className="h-5 w-5" />
                                                {t('contact.form.send')}
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Map Embed */}
                    <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4856.253229086037!2d116.89179551134761!3d-1.2428661355766353!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2df145d9b0716dfd%3A0xe7aa867936db72c7!2sDPMPTSP%20Kota%20Balikpapan!5e1!3m2!1sid!2sid!4v1769050404250!5m2!1sid!2sid"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="DPMPTSP Balikpapan Location"
                        />
                    </div>
                </main>

                <PublicFooter />
            </div>
        </>
    );
}
