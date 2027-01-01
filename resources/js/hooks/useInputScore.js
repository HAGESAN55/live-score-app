import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ASSIGNED_BIDANG,
    DUMMY_MODULS,
    INITIAL_PESERTA,
} from '../data/dummyJuriData';

export function useInputScore() {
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

        // Nanti tinggal diganti dengan api.post('/juri/skor', ...)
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

    return {
        assignedBidang: ASSIGNED_BIDANG,
        moduls: DUMMY_MODULS,
        pesertaCount: pesertaList.length,
        filteredPeserta,
        selectedId,
        setSelectedId,
        selectedPeserta,
        activeModulId,
        setActiveModulId,
        activeModul,
        searchQuery,
        setSearchQuery,
        totalSkor,
        saving,
        toast,
        handleScoreChange,
        handleCatatanChange,
        handleSave,
        handleLogout,
        isPesertaComplete,
    };
}