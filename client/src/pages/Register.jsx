import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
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
            const res = await api.post('/auth/register', formData);
            login(res.data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div className="max-w-sm mx-auto mt-10 bg-white p-8 rounded-lg shadow text-center">
            <h2 className="text-2xl font-bold mb-5">Create an Account</h2>

            {error && (
                <p className="bg-red-100 text-red-700 px-3 py-2 rounded mb-3 text-sm">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 rounded px-3 py-2 w-full"
                />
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
                    Register
                </button>
            </form>

            <p className="mt-4 text-sm">
                Already have an account?{' '}
                <Link to="/login" className="text-primary font-semibold">
                    Login here
                </Link>
            </p>
        </div>
    );
};

export default Register;