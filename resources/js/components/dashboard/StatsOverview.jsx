import React from 'react';
import { LayoutGrid, Users, Clock, RefreshCw } from 'lucide-react';

export default function StatsOverview({ stats }) {
    const items = [
        {
            label: 'Total Bidang',
            value: `${stats.totalBidang} Mata Lomba`,
            icon: LayoutGrid,
        },
        {
            label: 'Total Peserta',
            value: `${stats.totalPeserta} Peserta`,
            icon: Users,
        },
        {
            label: 'Sesi Berjalan',
            value: `${stats.sesiBerjalan} Bidang Live`,
            icon: Clock,
        },
        {
            label: 'Pembaruan',
            value: 'Tiap 10 Detik (Auto-Sync)',
            icon: RefreshCw,
        },
    ];

    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => {
                const Icon = item.icon;
                return (
                    <div
                        key={item.label}
                        className="rounded-xl border border-slate-800/90 bg-[#0e1320] p-5 transition hover:border-slate-700"
                    >
                        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
                            <Icon className="h-3.5 w-3.5 text-slate-400" />
                            <span>{item.label}</span>
                        </div>
                        <p className="text-lg font-bold tracking-tight text-white">
                            {item.value}
                        </p>
                    </div>
                );
            })}
        </section>
    );
}