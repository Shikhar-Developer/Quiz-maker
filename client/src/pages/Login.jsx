import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await api.post('/auth/login', formData);
            login(res.data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials');
        }
    };

    return (
        <div className="max-w-sm mx-auto mt-10 bg-white p-8 rounded-lg shadow text-center">
            <h2 className="text-2xl font-bold mb-5">Login</h2>

            {error && (
                <p className="bg-red-100 text-red-700 px-3 py-2 rounded mb-3 text-sm">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 rounded px-3 py-2 w-full"
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 rounded px-3 py-2 w-full"
                />
                <button
                    type="submit"
                    className="bg-primary hover:bg-primaryDark text-white font-bold py-2 rounded mt-2"
                >
                    Login
                </button>
            </form>

            <p className="mt-4 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary font-semibold">
                    Register here
                </Link>
            </p>
        </div>
    );
};

export default Login;