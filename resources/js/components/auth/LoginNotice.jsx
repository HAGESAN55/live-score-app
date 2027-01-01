import React from 'react';
import { Lightbulb, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function LoginInfoBox() {
    return (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-dashed border-slate-700 bg-[#131926] p-3.5 text-xs leading-relaxed text-slate-400">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
            <p>
                Akun Juri hanya dapat menginput nilai pada bidang lomba yang
                telah ditugaskan oleh Panitia.
            </p>
        </div>
    );
}

export function LoginFooterLink() {
    return (
        <div className="mt-6 text-center text-sm">
            <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
            >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Papan Skor Utama
            </Link>
            <p className="mt-1.5 text-xs text-slate-500">
                Hubungi Panitia Pusat jika bermasalah
            </p>
        </div>
    );
}