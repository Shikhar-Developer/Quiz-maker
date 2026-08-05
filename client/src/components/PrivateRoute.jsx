import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Wraps around pages that require login (e.g. Create Quiz).
// If no user is logged in, it redirects to the Login page instead of showing the page.
const PrivateRoute = ({ children }) => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default PrivateRoute;