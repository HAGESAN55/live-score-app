import React from 'react';
import { Search, CheckCircle2, Clock } from 'lucide-react';

export default function PesertaListSidebar({
    totalCount,
    pesertaList,
    selectedId,
    onSelect,
    searchQuery,
    onSearchChange,
    isPesertaComplete,
}) {
    return (
        <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0e1320] p-5">
                <h2 className="mb-3 text-base font-bold text-white">
                    Daftar Peserta ({totalCount})
                </h2>

                <div className="relative mb-4">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Cari kode atau nama peserta..."
                        className="w-full rounded-xl border border-slate-700/80 bg-[#151b2b] py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none focus:border-amber-400/60"
                    />
                </div>

                <div className="space-y-2.5">
                    {pesertaList.map((peserta) => {
                        const active = peserta.id === selectedId;
                        const done = isPesertaComplete(peserta);
                        return (
                            <button
                                key={peserta.id}
                                type="button"
                                onClick={() => onSelect(peserta.id)}
                                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition ${
                                    active
                                        ? 'border-amber-400/70 bg-amber-400/10'
                                        : 'border-slate-800/80 bg-[#131826] hover:border-slate-700 hover:bg-slate-800/50'
                                }`}
                            >
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-xs font-semibold text-amber-400">
                                            {peserta.kode}
                                        </span>
                                        <span className="truncate text-sm font-semibold text-white">
                                            {peserta.nama}
                                        </span>
                                    </div>
                                    <p className="mt-0.5 truncate text-xs text-slate-400">
                                        {peserta.sekolah}
                                    </p>
                                </div>

                                {done ? (
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                ) : (
                                    <Clock className="h-4 w-4 shrink-0 text-slate-500" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </aside>
    );
}