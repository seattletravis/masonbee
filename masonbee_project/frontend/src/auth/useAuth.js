// src/auth/useAuth.js
import { useEffect, useState } from 'react';
import { post, setTokens, getTokens, clearTokens } from '../api/client';

export default function useAuth() {
	const [access, setAccess] = useState(null);
	const [refreshToken, setRefreshToken] = useState(null);
	const [isAuthenticated, setIsAuthenticated] = useState(false);

	// Only for initial token check
	const [authLoading, setAuthLoading] = useState(true);

	// Only for login attempts
	const [loginLoading, setLoginLoading] = useState(false);

	const [loginError, setLoginError] = useState(
		localStorage.getItem('loginError') || null,
	);

	// INITIAL TOKEN LOAD
	useEffect(() => {
		const tokens = getTokens();

		if (tokens?.access) {
			setAccess(tokens.access);
			setRefreshToken(tokens.refresh || null);
			setIsAuthenticated(true);
		} else {
			setAccess(null);
			setRefreshToken(null);
			setIsAuthenticated(false);
		}

		setAuthLoading(false);
	}, []);

	const login = async (username, password) => {
		setLoginLoading(true);
		setLoginError(null);
		localStorage.removeItem('loginError');

		try {
			const tokens = await post('/api/token/', { username, password });

			setTokens(tokens);
			setAccess(tokens.access);
			setRefreshToken(tokens.refresh || null);
			setIsAuthenticated(true);

			return tokens;
		} catch (err) {
			const msg = 'Incorrect username or password.';
			setLoginError(msg);
			localStorage.setItem('loginError', msg);

			setAccess(null);
			setRefreshToken(null);
			setIsAuthenticated(false);

			throw err;
		} finally {
			setLoginLoading(false);
		}
	};

	const logout = () => {
		clearTokens();
		setAccess(null);
		setRefreshToken(null);
		setIsAuthenticated(false);
		setLoginError(null);
		localStorage.removeItem('loginError');
	};

	return {
		login,
		logout,
		access,
		refreshToken,
		isAuthenticated,

		// expose both
		authLoading,
		loginLoading,

		loginError,
	};
}
