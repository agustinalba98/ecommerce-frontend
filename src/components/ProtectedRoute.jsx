import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children, requiredRole }) {
    const { user } = useAuth();
    const location = useLocation();
    if (!user || !localStorage.getItem('token')) return <Navigate to="/login" replace state={{ from: location }} />;
    if (requiredRole && user.role !== requiredRole) return <Navigate to="/" replace />;
    return children;
}
