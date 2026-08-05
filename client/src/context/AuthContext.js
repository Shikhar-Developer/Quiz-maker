import { createContext, useState, useContext } from 'react';

// This context holds the logged-in user's info across the whole app
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Load user from localStorage on first render (so refresh doesn't log you out)
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('user');
        return stored ? JSON.parse(stored) : null;
    });

    // Called after successful login/register
    const login = (userData) => {
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    // Called when user logs out
    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook so components can easily access auth state:
// const { user, login, logout } = useAuth();
export const useAuth = () => useContext(AuthContext);