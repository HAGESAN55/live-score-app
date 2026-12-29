import React, { useState } from 'react';
import {
    ClipboardCheck,
    CreditCard,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    ArrowLeft,
    Lightbulb,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import api from '../api/axios';

export default function LoginPage() {
    const navigate = useNavigate();

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/login', {
                email: identifier, // bisa disesuaikan dengan field backend (email / id_juri)
                password,
                remember,
            });

            // Simpan token (misal dari Laravel Sanctum)
            if (response.data?.token) {
                localStorage.setItem('juri_token', response.data.token);
            }

            // Arahkan ke dashboard input nilai juri
            navigate('/juri/input-skor');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    'ID Juri / Email atau password tidak sesuai.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#070a12] text-slate-100">
            <Navbar />

            <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12">
                {/* Card Login */}
                <div className="w-full max-w-md rounded-2xl border border-slate-800/90 bg-[#0e1320] p-8 shadow-2xl shadow-black/40">
                    {/* Ikon Atas */}
                    <div className="mb-5 flex justify-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 shadow-[0_0_25px_rgba(251,191,36,0.2)]">
                            <ClipboardCheck className="h-9 w-9 text-amber-400" />
                        </div>
                    </div>

                    {/* Badge Portal */}
                    <div className="mb-4 flex justify-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-amber-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                            PORTAL KHUSUS JURI PENILAI
                        </span>
                    </div>

                    {/* Heading */}
                    <div className="mb-7 text-center">
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            Masuk sebagai Juri
                        </h1>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                            Masukkan akun juri untuk menginput dan memvalidasi
                            skor peserta secara real-time
                        </p>
                    </div>

                    {/* Pesan Error */}
                    {error && (
                        <div className="mb-5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Input ID Juri / Email */}
                        <div>
                            <label
                                htmlFor="identifier"
                                className="mb-2 block text-sm font-medium text-slate-200"
                            >
                                ID Juri / Email
                            </label>
                            <div className="relative">
                                <CreditCard className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <input
                                    id="identifier"
                                    type="text"
                                    required
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    placeholder="Masukkan ID Juri atau Email resmi"
                                    className="w-full rounded-xl border border-slate-700/80 bg-[#171d2c] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                                />
                            </div>
                        </div>

                        {/* Input Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-slate-200"
                            >
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••••••"
                                    className="w-full rounded-xl border border-slate-700/80 bg-[#171d2c] py-3 pl-10 pr-11 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                                    aria-label={
                                        showPassword
                                            ? 'Sembunyikan password'
                                            : 'Lihat password'
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember & Forgot Password */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex cursor-pointer items-center gap-2 text-slate-300">
                                <input
                                    type="checkbox"
                                    checked={remember}
                                    onChange={(e) => setRemember(e.target.checked)}
                                    className="h-4 w-4 rounded border-slate-600 bg-[#171d2c] text-amber-400 focus:ring-amber-400/30"
                                />
                                Ingat akun Juri
                            </label>
                            <Link
                                to="/lupa-password"
                                className="font-medium text-sky-400 transition hover:text-sky-300"
                            >
                                Lupa password?
                            </Link>
                        </div>

                        {/* Tombol Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span>
                                {loading ? 'Memproses...' : 'Masuk sebagai Juri'}
                            </span>
                            {!loading && <ArrowRight className="h-4 w-4" />}
                        </button>
                    </form>

                    {/* Kotak Informasi */}
                    <div className="mt-6 flex items-start gap-3 rounded-xl border border-dashed border-slate-700 bg-[#131926] p-3.5 text-xs leading-relaxed text-slate-400">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                        <p>
                            Akun Juri hanya dapat menginput nilai pada bidang lomba
                            yang telah ditugaskan oleh Panitia.
                        </p>
                    </div>
                </div>

                {/* Footer Link */}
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
            </main>
        </div>
    );
}