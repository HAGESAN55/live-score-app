import React from 'react';
import { ChevronDown, RefreshCw } from 'lucide-react';
import RankIndicator from '../common/RankIndicator';

export default function LeaderBoardTable({
    bidangList,
    selectedBidang,
    onSelectBidang,
    rows,
    lastUpdated,
}) {
    const renderRankBadge = (rank) => {
        if (rank === 1) {
            return (
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-extrabold text-slate-950 shadow-sm shadow-amber-400/40">
                    1
                </span>
            );
        }
        if (rank === 2) {
            return (
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-300 text-xs font-extrabold text-slate-950">
                    2
                </span>
            );
        }
        if (rank === 3) {
            return (
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-600 text-xs font-extrabold text-white">
                    3
                </span>
            );
        }
        return (
            <span className="inline-flex h-7 w-7 items-center justify-center text-sm font-semibold text-slate-300">
                {rank}
            </span>
        );
    };

    return (
        <div className="rounded-2xl border border-slate-800/90 bg-[#0e1320] p-6">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-white">
                    Live Leaderboard Bidang Lomba
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold tracking-wide text-white">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    LIVE
                </span>
            </div>

            {/* Dropdown Pilih Bidang Lomba */}
            <div className="mb-5 flex flex-wrap items-center gap-3 text-sm">
                <span className="text-slate-400">Pilih Bidang Lomba:</span>
                <div className="relative">
                    <select
                        value={selectedBidang}
                        onChange={(e) => onSelectBidang(e.target.value)}
                        className="appearance-none rounded-lg border border-slate-700/80 bg-[#151b2b] py-1.5 pl-3 pr-9 font-medium text-white outline-none transition focus:border-amber-400/60"
                    >
                        {bidangList.map((bidang) => (
                            <option key={bidang.id} value={bidang.nama}>
                                {bidang.nama}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
            </div>

            {/* Tabel */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                    <thead>
                        <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400">
                            <th className="py-3 pr-3">Peringkat</th>
                            <th className="py-3 pr-3">Kode</th>
                            <th className="py-3 pr-3">Nama Peserta</th>
                            <th className="py-3 pr-3 text-right">Modul 1</th>
                            <th className="py-3 pr-3 text-right">Modul 2</th>
                            <th className="py-3 pr-3 text-right">Total Skor</th>
                            <th className="py-3 text-right">Perubahan</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                        {rows.map((row) => (
                            <tr
                                key={row.kode}
                                className="transition hover:bg-slate-800/30"
                            >
                                <td className="py-3.5 pr-3">
                                    {renderRankBadge(row.rank)}
                                </td>
                                <td className="py-3.5 pr-3 font-mono text-xs text-slate-300">
                                    {row.kode}
                                </td>
                                <td className="py-3.5 pr-3">
                                    <p className="font-semibold text-white">
                                        {row.nama}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        {row.sekolah}
                                    </p>
                                </td>
                                <td className="py-3.5 pr-3 text-right font-mono text-slate-200">
                                    {row.modul1.toFixed(2)}
                                </td>
                                <td className="py-3.5 pr-3 text-right font-mono text-slate-200">
                                    {row.modul2.toFixed(2)}
                                </td>
                                <td className="py-3.5 pr-3 text-right font-mono font-bold text-white">
                                    {row.total.toFixed(2)}
                                </td>
                                <td className="py-3.5 text-right">
                                    <RankIndicator diff={row.diff} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Footer Update Info */}
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <RefreshCw className="h-3.5 w-3.5" />
                <span>
                    Terakhir diperbarui: {lastUpdated} | Auto-polling aktif
                </span>
            </div>
        </div>
    );
}