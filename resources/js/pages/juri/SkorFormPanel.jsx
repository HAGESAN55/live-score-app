import React from 'react';
import { ClipboardCheck, AlertCircle, Save } from 'lucide-react';

export default function SkorFormPanel({
    selectedPeserta,
    totalSkor,
    moduls,
    activeModulId,
    setActiveModulId,
    activeModul,
    saving,
    onScoreChange,
    onCatatanChange,
    onSave,
}) {
    return (
        <section className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0e1320] p-6">
                {/* Header Peserta & Total Skor */}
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

                {/* Pilih Modul */}
                <div className="mb-6">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Pilih Modul Penilaian
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {moduls.map((modul) => {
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

                {/* Form Input */}
                <form onSubmit={onSave} className="space-y-5">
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
                            onChange={(e) => onScoreChange(e.target.value)}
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
                            onChange={(e) => onCatatanChange(e.target.value)}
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
    );
}