// src/auth/PublicRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuthContext } from './AuthProvider';

export default function PublicRoute({ children }) {
	const { isAuthenticated, authLoading } = useAuthContext();

	// Only redirect once we know the auth state
	if (!authLoading && isAuthenticated) {
		return <Navigate to='/dashboard' replace />;
	}

	return children;
}
