import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=outfit:300,400,500,600,700,800" rel="stylesheet" />
            </Head>
            {/* Forced Dark Mode wrapper for the whole page */}
            <div className="dark min-h-screen w-full selection:bg-emerald-500/30 selection:text-emerald-200">
                <div className="min-h-screen flex flex-col justify-between relative overflow-hidden bg-neutral-950 text-neutral-200">

                    {/* Abstract Background Effects */}
                    <div className="absolute inset-0 z-0 pointer-events-none">
                        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]"></div>
                        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-teal-600/20 rounded-full blur-[120px]"></div>
                        <div className="absolute -bottom-40 right-1/4 w-96 h-96 bg-emerald-700/20 rounded-full blur-[120px]"></div>
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTIwIDBoLTIwdjIwaDIwdi0yMHptLTE5IDE5di0xOGgxOHYxOGgtMTh6IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')] opacity-20 mix-blend-overlay"></div>
                    </div>

                    {/* Navigation */}
                    <nav className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 py-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">TOPSIS<span className="text-emerald-400">.</span></span>
                        </div>
                        <div className="flex gap-4">
                            {auth.user ? (
                                <Link href={route('dashboard')}>
                                    <Button className="glass-panel text-white hover:bg-white/20 transition-all">Dashboard</Button>
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="hidden sm:inline-flex">
                                        <Button variant="ghost" className="text-neutral-300 hover:text-white hover:bg-white/10">Login</Button>
                                    </Link>
                                    <Link href={route('register')}>
                                        <Button className="bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all">Mulai Sekarang</Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>

                    {/* Hero Section */}
                    <main className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 flex-1 flex flex-col items-center justify-center text-center py-20 lg:py-32">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                            <span className="text-sm font-medium text-emerald-100">Sistem Pendukung Keputusan Cerdas</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
                            Keputusan Terbaik, <br className="hidden md:block" />
                            <span className="text-gradient">Lebih Cepat & Akurat.</span>
                        </h1>

                        <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                            Gunakan metode <strong className="text-white">TOPSIS</strong> untuk menganalisis data, mempertimbangkan bobot kriteria, dan menentukan alternatif paling ideal secara matematis.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
                            {auth.user ? (
                                <Link href={route('dashboard')}>
                                    <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_0_30px_rgba(16,185,129,0.4)] rounded-full transition-all hover:scale-105">
                                        Masuk ke Dashboard
                                    </Button>
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('register')}>
                                        <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_0_30px_rgba(16,185,129,0.4)] rounded-full transition-all hover:scale-105">
                                            Coba Gratis Sekarang
                                        </Button>
                                    </Link>
                                    <Link href={route('login')}>
                                        <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold glass-panel rounded-full text-white border-white/20 hover:bg-white/10 transition-all">
                                            Masuk
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </main>

                    {/* Features Grid */}
                    <section className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 py-20 border-t border-white/10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    title: "Manajemen Kriteria Dinamis",
                                    desc: "Tentukan benefit/cost dan bobot preferensi dengan sistem yang fleksibel.",
                                    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                                },
                                {
                                    title: "Matriks Evaluasi Akurat",
                                    desc: "Input nilai alternatif ke dalam matriks keputusan dengan antarmuka spreadsheet yang intuitif.",
                                    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0118 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-3.75 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5-3.75C5.496 8.25 6 7.746 6 7.125v-1.5M4.875 8.25C5.496 8.25 6 8.754 6 9.375v1.5m0-5.25v5.25m0-5.25C6 5.004 6.504 4.5 7.125 4.5h9.75c.621 0 1.125.504 1.125 1.125m1.125 2.625h1.5m-1.5 0A1.125 1.125 0 0118 7.125v-1.5m1.125 2.625c-.621 0-1.125.504-1.125 1.125v1.5m2.625-3.75h-1.5m1.5 0c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M18 5.625v5.25m0-5.25C18 5.004 18.504 4.5 19.125 4.5H20.625m-14.625 9h9.75c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125H7.125A1.125 1.125 0 016 16.875v-1.5C6 14.754 6.504 14.25 7.125 14.25z" />
                                },
                                {
                                    title: "Hasil Perankingan Otomatis",
                                    desc: "Dapatkan solusi optimal berupa peringkat alternatif dengan perhitungan jarak positif dan negatif ideal.",
                                    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                                }
                            ].map((feature, idx) => (
                                <div key={idx} className="glass-card rounded-2xl p-8 animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${700 + (idx * 150)}ms` }}>
                                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20">
                                        <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            {feature.icon}
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                    <p className="text-neutral-400 leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Footer */}
                    <footer className="relative z-10 w-full border-t border-white/5 py-8 text-center text-sm text-neutral-500">
                        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                            <p>&copy; {new Date().getFullYear()} TOPSIS. Hak Cipta Dilindungi.</p>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-emerald-400 transition-colors">Kebijakan Privasi</a>
                                <a href="#" className="hover:text-emerald-400 transition-colors">Syarat & Ketentuan</a>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </>
    );
}
