import React from 'react';
import { CreditCard, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LoginForm({
    identifier,
    setIdentifier,
    password,
    setPassword,
    remember,
    setRemember,
    showPassword,
    setShowPassword,
    loading,
    error,
    onSubmit,
}) {
    return (
        <>
            {error && (
                <div className="mb-5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
                    {error}
                </div>
            )}

            <form onSubmit={onSubmit} className="space-y-5">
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
        </>
    );
}