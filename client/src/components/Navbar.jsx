import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-800 text-white px-6 py-4 gap-3 sm:gap-0 flex-wrap">
            <Link to="/" className="text-xl font-bold">
                Quiz Maker
            </Link>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <Link to="/quizzes" className="hover:underline">
                    Browse Quizzes
                </Link>

                {user ? (
                    <>
                        <Link to="/create-quiz" className="hover:underline">
                            Create Quiz
                        </Link>
                        <span className="text-sm opacity-80">Hi, {user.name}</span>
                        <button
                            onClick={handleLogout}
                            className="bg-danger hover:bg-dangerDark text-white px-3 py-1.5 rounded text-sm"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="hover:underline">
                            Login
                        </Link>
                        <Link to="/register" className="hover:underline">
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;