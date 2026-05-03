// src/auth/PublicRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuthContext } from './AuthProvider';

export default function PublicRoute({ children }) {
	const { isAuthenticated, loading } = useAuthContext();

	// if (loading && isAuthenticated) {
	// 	return <div>Loading...</div>;
	// }

	if (loading) {
		return children; // allow login page to render while loading
	}

	if (isAuthenticated) {
		return <Navigate to='/dashboard' replace />;
	}

	return children;
}
