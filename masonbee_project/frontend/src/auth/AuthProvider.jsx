// src/auth/AuthProvider.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import useAuth from './useAuth';

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
	// ⭐ Persistent login error (survives remount)
	const [loginError, setLoginError] = useState(() => {
		return sessionStorage.getItem('loginError') || null;
	});

	useEffect(() => {
		if (loginError) {
			sessionStorage.setItem('loginError', loginError);
		} else {
			sessionStorage.removeItem('loginError');
		}
	}, [loginError]);

	useEffect(() => {
		if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {
			setLoginError(null);
		}
	}, []);

	const {
		login,
		logout,
		refresh,
		access,
		refreshToken,
		isAuthenticated,
		authLoading,
		loginLoading,
	} = useAuth(setLoginError);

	const value = {
		// Auth API
		login,
		logout,
		refresh,
		access,
		refreshToken,
		isAuthenticated,
		authLoading,
		loginLoading,

		// ⭐ Persistent error
		loginError,
		setLoginError,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
	return useContext(AuthContext);
}
