import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from './AuthProvider';

export default function ProtectedRoute({ children }) {
	const { isAuthenticated, authLoading } = useAuthContext();
	const location = useLocation();

	if (authLoading) {
		return <div>Loading...</div>;
	}

	// Prevent redirect loop
	if (!isAuthenticated && location.pathname !== '/login') {
		return <Navigate to='/login' replace />;
	}

	return children;
}
