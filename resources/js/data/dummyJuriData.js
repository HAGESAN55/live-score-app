export const ASSIGNED_BIDANG = {
    nama: 'IT Network Systems Administration',
    kode: 'NET',
    juriNama: 'Dewan Juri #01',
};

export const DUMMY_MODULS = [
    { id: 1, nama: 'Modul 1: Routing & Switching', bobot: 50, maxSkor: 100 },
    { id: 2, nama: 'Modul 2: Linux Server & Security', bobot: 50, maxSkor: 100 },
];

export const INITIAL_PESERTA = [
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