import React from 'react';
import Navbar from '../components/layout/Navbar';
import LoginHeader from '../components/auth/LoginHeader';
import LoginForm from '../components/auth/LoginForm';
import {
    LoginInfoBox,
    LoginFooterLink,
} from '../components/auth/LoginNotice';
import { useLogin } from '../hooks/useLogin';

export default function LoginPage() {
    const login = useLogin();

    return (
        <div className="min-h-screen bg-[#070a12] text-slate-100">
            <Navbar />

            <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-12">
                <div className="w-full max-w-md rounded-2xl border border-slate-800/90 bg-[#0e1320] p-8 shadow-2xl shadow-black/40">
                    <LoginHeader />
                    <LoginForm
                        identifier={login.identifier}
                        setIdentifier={login.setIdentifier}
                        password={login.password}
                        setPassword={login.setPassword}
                        remember={login.remember}
                        setRemember={login.setRemember}
                        showPassword={login.showPassword}
                        setShowPassword={login.setShowPassword}
                        loading={login.loading}
                        error={login.error}
                        onSubmit={login.handleSubmit}
                    />
                    <LoginInfoBox />
                </div>

                <LoginFooterLink />
            </main>
        </div>
    );
}