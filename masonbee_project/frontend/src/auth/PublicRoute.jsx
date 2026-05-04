// src/auth/PublicRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuthContext } from './AuthProvider';

export default function PublicRoute({ children }) {
	const { isAuthenticated, loading } = useAuthContext();

	// Only redirect if we KNOW the user is authenticated
	if (!loading && isAuthenticated) {
		return <Navigate to='/dashboard' replace />;
	}

	// Otherwise, always show the public page
	return children;
}
