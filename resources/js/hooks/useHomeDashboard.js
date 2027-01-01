import { useState } from 'react';
import {
    DUMMY_STATS,
    DUMMY_BIDANG,
    DUMMY_LEADERBOARD,
} from '../data/dummyHomeData';

export function useHomeDashboard() {
    const [selectedBidang, setSelectedBidang] = useState(DUMMY_BIDANG[0].nama);

    // Nanti tinggal tambahkan useEffect + setInterval 10 detik di sini
    // untuk mengambil data real-time dari API Laravel

    return {
        stats: DUMMY_STATS,
        bidangList: DUMMY_BIDANG,
        leaderboardRows: DUMMY_LEADERBOARD,
        selectedBidang,
        setSelectedBidang,
        lastUpdated: '12 detik yang lalu',
    };
}