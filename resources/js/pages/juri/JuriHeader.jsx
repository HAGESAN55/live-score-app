import React from 'react';
import { Trophy, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function JuriHeader({ assignedBidang, onLogout }) {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0b0e17]/95 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4">
                    <Link to="/" className="flex items-center gap-2.5">
                        <Trophy className="h-6 w-6 text-amber-400" />
                        <span className="text-lg font-extrabold tracking-wide text-white">
                            LKS<span className="font-semibold text-slate-300"> TJKT Kota Depok</span>
                        </span>
                    </Link>
                    <span className="hidden h-5 w-px bg-slate-800 sm:block" />
                    <span className="hidden rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-0.5 text-xs font-semibold text-amber-300 sm:inline-flex">
                        PORTAL PENILAIAN JURI
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-semibold text-white">
                            {assignedBidang.juriNama}
                        </p>
                        <p className="text-xs text-slate-400">
                            {assignedBidang.nama}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onLogout}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-300"
                    >
                        <LogOut className="h-4 w-4" />
                        <span className="hidden sm:inline">Keluar</span>
                    </button>
                </div>
            </div>
        </header>
    );
}