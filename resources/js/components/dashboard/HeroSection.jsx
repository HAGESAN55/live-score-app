import React from 'react';

export default function HeroSection() {
    return (
        <section className="mx-auto mb-12 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-[#131826] px-4 py-1 text-[11px] font-semibold tracking-wider text-slate-300">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                SISTEM LIVE SCORE RESMI
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Papan Skor Real-Time LKS TJKT Kota Depok 2027
            </h1>

            <p className="mt-4 text-sm text-slate-400 sm:text-base">
                Pantau perolehan nilai peserta per bidang mata lomba secara
                langsung dari dewan juri
            </p>
        </section>
    );
}