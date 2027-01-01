import axios from 'axios';

const api = axios.create({
    baseURL: '/live-score-app', // sesuaikan jika tidak pakai /public
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('juri_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;