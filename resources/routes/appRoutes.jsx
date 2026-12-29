import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
// import InputSkorPage from './pages/juri/InputSkorPage';

export default function App() {
    return (
        // Jika akses lewat http://localhost/live-score-app/public, pakai basename ini.
        // Jika nanti pakai Virtual Host (misal http://lombalive.test), hapus atribut basename.
        <BrowserRouter basename="/live-score-app/public">
            <Routes>
                {/* <Route path="/" element={<HomePage />} /> */}
                <Route path="/login/juri" element={<LoginPage />} />
                
                {/* Contoh route lain nanti */}
                {/* <Route path="/juri/input-skor" element={<InputSkorPage />} /> */}
                
                {/* Fallback jika URL tidak ditemukan */}
                <Route path="*" element={<HomePage />} />
            </Routes>
        </BrowserRouter>
    );
}