<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class LombaSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Bidang Lomba (wajib pertama karena dirujuk tabel lain)
        $bidangId = DB::table('bidang_lombas')->insertGetId([
            'kode' => 'NET',
            'nama' => 'IT Network Systems Administration',
            'status' => 'LIVE',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('bidang_lombas')->insert([
            ['kode' => 'WEB', 'nama' => 'Web Technologies', 'status' => 'LIVE', 'created_at' => now(), 'updated_at' => now()],
            ['kode' => 'CLD', 'nama' => 'Cloud Computing', 'status' => 'LIVE', 'created_at' => now(), 'updated_at' => now()],
            ['kode' => 'GDT', 'nama' => 'Graphic Design Technology', 'status' => 'LIVE', 'created_at' => now(), 'updated_at' => now()],
            ['kode' => 'ELC', 'nama' => 'Electronics', 'status' => 'BREAK', 'created_at' => now(), 'updated_at' => now()],
            ['kode' => 'CAD', 'nama' => 'Mechanical CAD', 'status' => 'SELESAI', 'created_at' => now(), 'updated_at' => now()],
        ]);

        // 2. Akun Juri (email: juri@lombalive.com | password: password)
        $juriId = DB::table('users')->insertGetId([
            'name' => 'Dewan Juri #01',
            'email' => 'juri@lombalive.com',
            'password' => Hash::make('password'),
            'role' => 'juri',
            'bidang_lomba_id' => $bidangId,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // 3. Modul Penilaian
        $modul1Id = DB::table('moduls')->insertGetId([
            'bidang_lomba_id' => $bidangId,
            'nama' => 'Modul 1: Routing & Switching',
            'bobot' => 50,
            'max_skor' => 100.00,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $modul2Id = DB::table('moduls')->insertGetId([
            'bidang_lomba_id' => $bidangId,
            'nama' => 'Modul 2: Linux Server & Security',
            'bobot' => 50,
            'max_skor' => 100.00,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // 4. Peserta Lomba
        $budiId = DB::table('pesertas')->insertGetId([
            'bidang_lomba_id' => $bidangId,
            'kode' => '#NET-04',
            'nama' => 'Budi Santoso',
            'sekolah' => 'SMK Negeri 1 Jakarta',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $rianId = DB::table('pesertas')->insertGetId([
            'bidang_lomba_id' => $bidangId,
            'kode' => '#NET-01',
            'nama' => 'Rian Hidayat',
            'sekolah' => 'SMK Negeri 2 Bandung',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $sitiId = DB::table('pesertas')->insertGetId([
            'bidang_lomba_id' => $bidangId,
            'kode' => '#NET-07',
            'nama' => 'Siti Aminah',
            'sekolah' => 'SMK Negeri 1 Surabaya',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('pesertas')->insert([
            'bidang_lomba_id' => $bidangId,
            'kode' => '#NET-08',
            'nama' => 'Andi Wijaya',
            'sekolah' => 'SMK Negeri 3 Semarang',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // 5. Nilai Awal (Penilaians)
        DB::table('penilaians')->insert([
            [
                'peserta_id' => $budiId,
                'modul_id' => $modul1Id,
                'juri_id' => $juriId,
                'skor' => 88.50,
                'catatan' => 'Konfigurasi VLAN rapi.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'peserta_id' => $budiId,
                'modul_id' => $modul2Id,
                'juri_id' => $juriId,
                'skor' => 92.00,
                'catatan' => 'SSH hardening sangat baik.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'peserta_id' => $rianId,
                'modul_id' => $modul1Id,
                'juri_id' => $juriId,
                'skor' => 91.00,
                'catatan' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'peserta_id' => $rianId,
                'modul_id' => $modul2Id,
                'juri_id' => $juriId,
                'skor' => 87.50,
                'catatan' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'peserta_id' => $sitiId,
                'modul_id' => $modul1Id,
                'juri_id' => $juriId,
                'skor' => 86.00,
                'catatan' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}