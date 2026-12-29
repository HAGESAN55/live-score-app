import React, { useState } from 'react';
import BadgeStatus from '../common/BagdeStatus';

export default function BidangStatusList({ bidangList, onSelectBidang }) {
    const [activeTab, setActiveTab] = useState('SEMUA');

    const tabs = [
        { key: 'SEMUA', label: 'Semua' },
        { key: 'LIVE', label: 'Sedang Live' },
        { key: 'SELESAI', label: 'Selesai' },
    ];

    const filteredList = bidangList.filter((item) => {
        if (activeTab === 'SEMUA') return true;
        return item.status === activeTab;
    });

    return (
        <div className="rounded-2xl border border-slate-800/90 bg-[#0e1320] p-6">
            <h2 className="mb-4 text-lg font-bold text-white">
                Status Bidang Mata Lomba
            </h2>

            {/* Filter Tab */}
            <div className="mb-4 grid grid-cols-3 rounded-lg bg-[#151b2b] p-1 text-xs font-medium">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`rounded-md py-1.5 transition ${
                            activeTab === tab.key
                                ? 'bg-slate-700/80 text-white shadow'
                                : 'text-slate-400 hover:text-white'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* List Bidang */}
            <div className="space-y-2.5">
                {filteredList.map((bidang) => (
                    <button
                        key={bidang.id}
                        type="button"
                        onClick={() => onSelectBidang(bidang.nama)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#131826] px-4 py-3 text-left transition hover:border-slate-700 hover:bg-slate-800/60"
                    >
                        <span className="truncate text-sm font-medium text-slate-200">
                            {bidang.nama}
                        </span>
                        <BadgeStatus status={bidang.status} />
                    </button>
                ))}
            </div>
        </div>
    );
}