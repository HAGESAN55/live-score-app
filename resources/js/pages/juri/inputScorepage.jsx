import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import JuriHeader from './JuriHeader';
import PesertaListSidebar from './PesertaListSidebar';
import SkorFormPanel from './SkorFormPanel';
import { useInputScore } from '../../hooks/useInputScore';

export default function InputScorepage() {
    const score = useInputScore();

    return (
        <div className="min-h-screen bg-[#070a12] text-slate-100">
            <JuriHeader
                assignedBidang={score.assignedBidang}
                onLogout={score.handleLogout}
            />

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <Link
                            to="/"
                            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Lihat Papan Skor Publik
                        </Link>
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            Input &amp; Validasi Skor Peserta
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Bidang Lomba:{' '}
                            <span className="font-semibold text-amber-400">
                                {score.assignedBidang.nama}
                            </span>
                        </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        Sesi Penilaian Aktif
                    </div>
                </div>

                {score.toast && (
                    <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <span>{score.toast}</span>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <PesertaListSidebar
                        totalCount={score.pesertaCount}
                        pesertaList={score.filteredPeserta}
                        selectedId={score.selectedId}
                        onSelect={score.setSelectedId}
                        searchQuery={score.searchQuery}
                        onSearchChange={score.setSearchQuery}
                        isPesertaComplete={score.isPesertaComplete}
                    />

                    <SkorFormPanel
                        selectedPeserta={score.selectedPeserta}
                        totalSkor={score.totalSkor}
                        moduls={score.moduls}
                        activeModulId={score.activeModulId}
                        setActiveModulId={score.setActiveModulId}
                        activeModul={score.activeModul}
                        saving={score.saving}
                        onScoreChange={score.handleScoreChange}
                        onCatatanChange={score.handleCatatanChange}
                        onSave={score.handleSave}
                    />
                </div>
            </main>
        </div>
    );
}