// src/auth/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuthContext } from './AuthProvider';

export default function ProtectedRoute({ children }) {
	const { isAuthenticated, authLoading } = useAuthContext();

	// Wait for initial auth check
	if (authLoading) {
		return <div>Loading...</div>;
	}

	// If not logged in, redirect
	if (!isAuthenticated) {
		return <Navigate to='/login' replace />;
	}

	// Otherwise render the protected page
	return children;
}
