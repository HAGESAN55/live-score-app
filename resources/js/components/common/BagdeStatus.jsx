import React from 'react';

export default function BadgeStatus({ status }) {
    const styles = {
        LIVE: 'bg-emerald-500 text-slate-950',
        BREAK: 'bg-amber-400 text-slate-950',
        SELESAI: 'bg-slate-600/80 text-slate-200',
        FROZEN: 'bg-sky-500 text-slate-950',
    };

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${
                styles[status] || styles.SELESAI
            }`}
        >
            {status === 'LIVE' && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-950" />
            )}
            {status}
        </span>
    );
}