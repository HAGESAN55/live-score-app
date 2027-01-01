import React from 'react';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/dashboard/HeroSection';
import StatsOverview from '../components/dashboard/StatsOverview';
import LeaderboardTable from '../components/dashboard/LeaderBoardTable';
import BidangStatusList from '../components/dashboard/BidangStatusList';
import { useHomeDashboard } from '../hooks/useHomeDashboard';

export default function HomePage() {
    const {
        stats,
        bidangList,
        leaderboardRows,
        selectedBidang,
        setSelectedBidang,
        lastUpdated,
    } = useHomeDashboard();

    return (
        <div className="min-h-screen bg-[#070a12] text-slate-100">
            <Navbar />

            <main className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
                <HeroSection />

                <div className="mb-8">
                    <StatsOverview stats={stats} />
                </div>

                <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <LeaderboardTable
                            bidangList={bidangList}
                            selectedBidang={selectedBidang}
                            onSelectBidang={setSelectedBidang}
                            rows={leaderboardRows}
                            lastUpdated={lastUpdated}
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <BidangStatusList
                            bidangList={bidangList}
                            onSelectBidang={setSelectedBidang}
                        />
                    </div>
                </section>
            </main>
        </div>
    );
}