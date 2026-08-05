import axios from 'axios';

// Create a single axios instance so we don't repeat the base URL everywhere
const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
});

// This automatically attaches the JWT token (if it exists) to every request
api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
});

export default api;