import React from 'react';
import {Trophy, LogIn, Search} from 'lucide-react';
import {Link, useLocation} from 'react-router-dom';

export default function Navbar() {
    const location = useLocation();

    const navLinks = [
        {name: 'Beranda', path: '/'},
        {name: 'Bidang Lomba', path: '/bidang-lomba'},
        {name: 'Live Leaderboard', path: '/leaderboard'},
        {name: 'Jadwal', path: '/jadwal'},
        {name: 'Statistik', path: '/statistik'},
        // Navigasi input skor sementara
        {name: 'Input Skor', path: '/juri/input-skor'},
    ];

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0b0e17]/95 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link to="/" className="flex shrink-0 items-center gap-2.5">
                    <Trophy className="h-6 w-6 text-amber-400" />
                    <span className="text-lg font-extrabold tracking-wide text-white">
                        LKS<span className="font-semibold text-slate-300"> TJKT Kota Depok</span>
                    </span>
                </Link>

                {/* Menu Navigasi Tengah */}
                <nav className="hidden items-center gap-4 xl:gap-5 md:flex">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Aksi Kanan: Tombol Masuk Juri, Search, Live Badge */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/login/juri"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-sm font-medium text-white transition hover:border-amber-400/60 hover:bg-slate-800"
                    >
                        <LogIn className="h-4 w-4 text-slate-300" />
                        <span>Masuk Juri</span>
                    </Link>

                    <div className="relative hidden lg:block">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Cari peserta..."
                            className="w-44 xl:w-56 rounded-lg border border-slate-800 bg-[#131826] py-1.5 pl-9 pr-3 text-sm text-slate-200 placeholder-slate-500 outline-none transition focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/40"
                        />
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold tracking-wide text-white shadow-sm shadow-rose-600/30">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                        LIVE
                    </span>
                </div>
            </div>
        </header>
    );
}