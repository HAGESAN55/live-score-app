import React from 'react';

export default function RankIndicator({ diff }) {
    if (diff > 0) {
        return (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                ▲ +{diff}
            </span>
        );
    }
    if (diff < 0) {
        return (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400">
                ▼ {diff}
            </span>
        );
    }
    return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
            — 0
        </span>
    );
}