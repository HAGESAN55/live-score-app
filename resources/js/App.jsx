import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// 1. BAGIAN IMPORT
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import InputScorepage from './pages/juri/inputScorepage';

export default function App() {
    return (
        // Sesuaikan basename dengan URL yang kamu buka di XAMPP
        <BrowserRouter basename="/live-score-app">
            <Routes>
                {/* 2. BAGIAN PENDAFTARAN ROUTE */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login/juri" element={<LoginPage />} />
                <Route path="/juri/input-skor" element={<InputScorepage />} />
                
                {/* Fallback jika URL tidak dikenali */}
                <Route path="*" element={<HomePage />} />
            </Routes>
        </BrowserRouter>
    );
}