import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import StatsOverview from '../components/dashboard/StatsOverview';
import LeaderboardTable from '../components/dashboard/LeaderBoardTable';
import BidangStatusList from '../components/dashboard/BidangStatusList';

// Data sementara untuk preview UI (nanti tinggal ganti dari API Laravel)
const DUMMY_STATS = {
    totalBidang: 24,
    totalPeserta: 384,
    sesiBerjalan: 12,
};

const DUMMY_BIDANG = [
    { id: 1, nama: 'IT Network Systems Administration', status: 'LIVE' },
    { id: 2, nama: 'Web Technologies', status: 'LIVE' },
    { id: 3, nama: 'Cloud Computing', status: 'LIVE' },
    { id: 4, nama: 'Graphic Design Technology', status: 'LIVE' },
    { id: 5, nama: 'Electronics', status: 'BREAK' },
    { id: 6, nama: 'Mechanical CAD', status: 'SELESAI' },
];

const DUMMY_LEADERBOARD = [
    {
        rank: 1,
        kode: '#NET-04',
        nama: 'Budi Santoso',
        sekolah: 'SMK Negeri 1 Jakarta',
        modul1: 88.5,
        modul2: 92.0,
        total: 180.5,
        diff: 1,
    },
    {
        rank: 2,
        kode: '#NET-01',
        nama: 'Rian Hidayat',
        sekolah: 'SMK Negeri 2 Bandung',
        modul1: 91.0,
        modul2: 87.5,
        total: 178.5,
        diff: -1,
    },
    {
        rank: 3,
        kode: '#NET-07',
        nama: 'Siti Aminah',
        sekolah: 'SMK Negeri 1 Surabaya',
        modul1: 86.0,
        modul2: 89.0,
        total: 175.0,
        diff: 0,
    },
    {
        rank: 4,
        kode: '#NET-08',
        nama: 'Andi Wijaya',
        sekolah: 'SMK Negeri 3 Semarang',
        modul1: 84.5,
        modul2: 88.0,
        total: 172.5,
        diff: 2,
    },
    {
        rank: 5,
        kode: '#NET-09',
        nama: 'Fahmi Ramadhan',
        sekolah: 'SMK Negeri 1 Yogyakarta',
        modul1: 85.0,
        modul2: 86.5,
        total: 171.5,
        diff: -1,
    },
];

export default function HomePage() {
    const [selectedBidang, setSelectedBidang] = useState(DUMMY_BIDANG[0].nama);

    return (
        <div className="min-h-screen bg-[#070a12] text-slate-100">
            <Navbar />

            <main className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <section className="mx-auto mb-12 max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-[#131826] px-4 py-1 text-[11px] font-semibold tracking-wider text-slate-300">
                        <span className="h-2 w-2 rounded-full bg-rose-500" />
                        SISTEM LIVE SCORE RESMI
                    </span>

                    <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                        Papan Skor Real-Time LKS TJKT Kota Depok 2027
                    </h1>

                    <p className="mt-4 text-sm text-slate-400 sm:text-base">
                        Pantau perolehan nilai peserta per bidang mata lomba
                        secara langsung dari dewan juri
                    </p>
                </section>

                {/* 4 Kartu Statistik */}
                <div className="mb-8">
                    <StatsOverview stats={DUMMY_STATS} />
                </div>

                {/* Grid Utama: Leaderboard (Kiri) + Status Bidang (Kanan) */}
                <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <LeaderboardTable
                            bidangList={DUMMY_BIDANG}
                            selectedBidang={selectedBidang}
                            onSelectBidang={setSelectedBidang}
                            rows={DUMMY_LEADERBOARD}
                            lastUpdated="12 detik yang lalu"
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <BidangStatusList
                            bidangList={DUMMY_BIDANG}
                            onSelectBidang={setSelectedBidang}
                        />
                    </div>
                </section>
            </main>
        </div>
    );
}