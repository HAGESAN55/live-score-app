import React, { useState, useMemo } from 'react';
import {
    Trophy,
    LogOut,
    CheckCircle2,
    Clock,
    Save,
    Search,
    ClipboardCheck,
    AlertCircle,
    ArrowLeft,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ASSIGNED_BIDANG = {
    nama: 'IT Network Systems Administration',
    kode: 'NET',
    juriNama: 'Dewan Juri #01',
};

const DUMMY_MODULS = [
    { id: 1, nama: 'Modul 1: Routing & Switching', bobot: 50, maxSkor: 100 },
    { id: 2, nama: 'Modul 2: Linux Server & Security', bobot: 50, maxSkor: 100 },
];

const INITIAL_PESERTA = [
    {
        id: 1,
        kode: '#NET-04',
        nama: 'Budi Santoso',
        sekolah: 'SMK Negeri 1 Jakarta',
        scores: { 1: 88.5, 2: 92.0 },
        catatan: 'Konfigurasi VLAN dan SSH hardening rapi.',
    },
    {
        id: 2,
        kode: '#NET-01',
        nama: 'Rian Hidayat',
        sekolah: 'SMK Negeri 2 Bandung',
        scores: { 1: 91.0, 2: 87.5 },
        catatan: '',
    },
    {
        id: 3,
        kode: '#NET-07',
        nama: 'Siti Aminah',
        sekolah: 'SMK Negeri 1 Surabaya',
        scores: { 1: 86.0, 2: '' },
        catatan: '',
    },
    {
        id: 4,
        kode: '#NET-08',
        nama: 'Andi Wijaya',
        sekolah: 'SMK Negeri 3 Semarang',
        scores: { 1: '', 2: '' },
        catatan: '',
    },
];

export default function InputScorepage() {
    const navigate = useNavigate();

    const [pesertaList, setPesertaList] = useState(INITIAL_PESERTA);
    const [selectedId, setSelectedId] = useState(INITIAL_PESERTA[0].id);
    const [activeModulId, setActiveModulId] = useState(DUMMY_MODULS[0].id);
    const [searchQuery, setSearchQuery] = useState('');
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState('');

    const selectedPeserta = useMemo(
        () => pesertaList.find((p) => p.id === selectedId) || pesertaList[0],
        [pesertaList, selectedId]
    );

    const activeModul = useMemo(
        () => DUMMY_MODULS.find((m) => m.id === activeModulId) || DUMMY_MODULS[0],
        [activeModulId]
    );

    const filteredPeserta = useMemo(() => {
        const q = searchQuery.toLowerCase();
        return pesertaList.filter(
            (p) =>
                p.nama.toLowerCase().includes(q) ||
                p.kode.toLowerCase().includes(q) ||
                p.sekolah.toLowerCase().includes(q)
        );
    }, [pesertaList, searchQuery]);

    const totalSkor = useMemo(() => {
        return DUMMY_MODULS.reduce((sum, modul) => {
            const val = parseFloat(selectedPeserta.scores[modul.id]);
            return sum + (Number.isNaN(val) ? 0 : val);
        }, 0);
    }, [selectedPeserta]);

    const handleScoreChange = (value) => {
        if (value !== '' && (Number(value) < 0 || Number(value) > 100)) return;

        setPesertaList((prev) =>
            prev.map((p) =>
                p.id === selectedId
                    ? {
                          ...p,
                          scores: {
                              ...p.scores,
                              [activeModulId]: value === '' ? '' : value,
                          },
                      }
                    : p
            )
        );
    };

    const handleCatatanChange = (value) => {
        setPesertaList((prev) =>
            prev.map((p) =>
                p.id === selectedId ? { ...p, catatan: value } : p
            )
        );
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setToast('');

        setTimeout(() => {
            setSaving(false);
            setToast(
                `Skor ${activeModul.nama} untuk ${selectedPeserta.nama} (${selectedPeserta.kode}) berhasil disimpan!`
            );
            setTimeout(() => setToast(''), 3500);
        }, 600);
    };

    const handleLogout = () => {
        localStorage.removeItem('juri_token');
        navigate('/login/juri');
    };

    const isPesertaComplete = (peserta) =>
        DUMMY_MODULS.every(
            (m) => peserta.scores[m.id] !== '' && peserta.scores[m.id] !== undefined
        );

    return (
        <div className="min-h-screen bg-[#070a12] text-slate-100">
            <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0b0e17]/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="flex items-center gap-2.5">
                            <Trophy className="h-6 w-6 text-amber-400" />
                            <span className="text-lg font-extrabold tracking-wide text-white">
                                LKS<span className="font-semibold text-slate-300"> TJKT Kota Depok</span>
                            </span>
                        </Link>
                        <span className="hidden h-5 w-px bg-slate-800 sm:block" />
                        <span className="hidden rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-0.5 text-xs font-semibold text-amber-300 sm:inline-flex">
                            PORTAL PENILAIAN JURI
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-semibold text-white">
                                {ASSIGNED_BIDANG.juriNama}
                            </p>
                            <p className="text-xs text-slate-400">
                                {ASSIGNED_BIDANG.nama}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-300"
                        >
                            <LogOut className="h-4 w-4" />
                            <span className="hidden sm:inline">Keluar</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <Link
                            to="/"
                            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Lihat Papan Skor Publik
                        </Link>
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            Input &amp; Validasi Skor Peserta
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Bidang Lomba:{' '}
                            <span className="font-semibold text-amber-400">
                                {ASSIGNED_BIDANG.nama}
                            </span>
                        </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        Sesi Penilaian Aktif
                    </div>
                </div>

                {toast && (
                    <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300">
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                        <span>{toast}</span>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <aside className="lg:col-span-4">
                        <div className="rounded-2xl border border-slate-800/90 bg-[#0e1320] p-5">
                            <h2 className="mb-3 text-base font-bold text-white">
                                Daftar Peserta ({pesertaList.length})
                            </h2>

                            <div className="relative mb-4">
                                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Cari kode atau nama peserta..."
                                    className="w-full rounded-xl border border-slate-700/80 bg-[#151b2b] py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none focus:border-amber-400/60"
                                />
                            </div>

                            <div className="space-y-2.5">
                                {filteredPeserta.map((peserta) => {
                                    const active = peserta.id === selectedId;
                                    const done = isPesertaComplete(peserta);
                                    return (
                                        <button
                                            key={peserta.id}
                                            type="button"
                                            onClick={() => setSelectedId(peserta.id)}
                                            className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition ${
                                                active
                                                    ? 'border-amber-400/70 bg-amber-400/10'
                                                    : 'border-slate-800/80 bg-[#131826] hover:border-slate-700 hover:bg-slate-800/50'
                                            }`}
                                        >
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-mono text-xs font-semibold text-amber-400">
                                                        {peserta.kode}
                                                    </span>
                                                    <span className="truncate text-sm font-semibold text-white">
                                                        {peserta.nama}
                                                    </span>
                                                </div>
                                                <p className="mt-0.5 truncate text-xs text-slate-400">
                                                    {peserta.sekolah}
                                                </p>
                                            </div>

                                            {done ? (
                                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                            ) : (
                                                <Clock className="h-4 w-4 shrink-0 text-slate-500" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </aside>

                    <section className="lg:col-span-8">
                        <div className="rounded-2xl border border-slate-800/90 bg-[#0e1320] p-6">
                            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                                <div className="flex items-center gap-3.5">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10">
                                        <ClipboardCheck className="h-6 w-6 text-amber-400" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono text-xs font-bold text-amber-400">
                                                {selectedPeserta.kode}
                                            </span>
                                            <h2 className="text-lg font-bold text-white">
                                                {selectedPeserta.nama}
                                            </h2>
                                        </div>
                                        <p className="text-sm text-slate-400">
                                            {selectedPeserta.sekolah}
                                        </p>
                                    </div>
                                </div>

                                <div className="rounded-xl border border-slate-800 bg-[#131826] px-4 py-2 text-right">
                                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                                        Total Skor Sementara
                                    </p>
                                    <p className="font-mono text-2xl font-extrabold text-amber-400">
                                        {totalSkor.toFixed(2)}
                                    </p>
                                </div>
                            </div>

                            <div className="mb-6">
                                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Pilih Modul Penilaian
                                </p>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {DUMMY_MODULS.map((modul) => {
                                        const active = modul.id === activeModulId;
                                        const currentVal = selectedPeserta.scores[modul.id];
                                        return (
                                            <button
                                                key={modul.id}
                                                type="button"
                                                onClick={() => setActiveModulId(modul.id)}
                                                className={`rounded-xl border p-3.5 text-left transition ${
                                                    active
                                                        ? 'border-amber-400 bg-amber-400/10'
                                                        : 'border-slate-800 bg-[#151b2b] hover:border-slate-700'
                                                }`}
                                            >
                                                <p className="text-sm font-semibold text-white">
                                                    {modul.nama}
                                                </p>
                                                <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
                                                    <span>Maks: {modul.maxSkor} poin</span>
                                                    <span className="font-mono font-semibold text-amber-300">
                                                        {currentVal !== '' && currentVal !== undefined
                                                            ? `Nilai: ${Number(currentVal).toFixed(2)}`
                                                            : 'Belum dinilai'}
                                                    </span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <form onSubmit={handleSave} className="space-y-5">
                                <div>
                                    <label
                                        htmlFor="skor"
                                        className="mb-2 block text-sm font-medium text-slate-200"
                                    >
                                        Nilai {activeModul.nama} (0 – {activeModul.maxSkor})
                                    </label>
                                    <input
                                        id="skor"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        max="100"
                                        required
                                        value={selectedPeserta.scores[activeModulId] ?? ''}
                                        onChange={(e) => handleScoreChange(e.target.value)}
                                        placeholder="Contoh: 88.50"
                                        className="w-full rounded-xl border border-slate-700/80 bg-[#171d2c] px-4 py-3 font-mono text-lg font-bold text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="catatan"
                                        className="mb-2 block text-sm font-medium text-slate-200"
                                    >
                                        Catatan Juri (Opsional)
                                    </label>
                                    <textarea
                                        id="catatan"
                                        rows="3"
                                        value={selectedPeserta.catatan}
                                        onChange={(e) => handleCatatanChange(e.target.value)}
                                        placeholder="Tambahkan evaluasi singkat atau catatan teknis peserta..."
                                        className="w-full rounded-xl border border-slate-700/80 bg-[#171d2c] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                                    />
                                </div>

                                <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-slate-700 bg-[#131926] p-3.5 text-xs text-slate-400">
                                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                                    <p>
                                        Pastikan nilai yang dimasukkan sudah sesuai dengan rubrik
                                        penilaian. Setelah disimpan, skor akan langsung diperbarui
                                        pada <strong>Live Leaderboard</strong>.
                                    </p>
                                </div>

                                <div className="flex justify-end pt-2">
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <Save className="h-4 w-4" />
                                        <span>
                                            {saving ? 'Menyimpan...' : 'Simpan Nilai Peserta'}
                                        </span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}