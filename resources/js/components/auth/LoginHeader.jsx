import React from 'react';
import { ClipboardCheck } from 'lucide-react';

export default function LoginHeader() {
    return (
        <>
            <div className="mb-5 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 shadow-[0_0_25px_rgba(251,191,36,0.2)]">
                    <ClipboardCheck className="h-9 w-9 text-amber-400" />
                </div>
            </div>

            <div className="mb-4 flex justify-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-amber-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    PORTAL KHUSUS JURI PENILAI
                </span>
            </div>

            <div className="mb-7 text-center">
                <h1 className="text-2xl font-bold tracking-tight text-white">
                    Masuk sebagai Juri
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Masukkan akun juri untuk menginput dan memvalidasi skor
                    peserta secara real-time
                </p>
            </div>
        </>
    );
}