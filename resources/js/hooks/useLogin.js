import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export function useLogin() {
    const navigate = useNavigate();

    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/login', {
                email: identifier,
                password,
                remember,
            });

            if (response.data?.token) {
                localStorage.setItem('juri_token', response.data.token);
            }

            navigate('/juri/input-skor');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    'ID Juri / Email atau password tidak sesuai.'
            );
        } finally {
            setLoading(false);
        }
    };

    return {
        identifier,
        setIdentifier,
        password,
        setPassword,
        remember,
        setRemember,
        showPassword,
        setShowPassword,
        loading,
        error,
        handleSubmit,
    };
}