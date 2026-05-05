// src/auth/useAuth.js
import { useEffect, useState } from 'react';
import { post, setTokens, getTokens, clearTokens } from '../api/client';

export default function useAuth(setLoginError) {
	const [access, setAccess] = useState(null);
	const [refreshToken, setRefreshToken] = useState(null);
	const [isAuthenticated, setIsAuthenticated] = useState(false);

	const [authLoading, setAuthLoading] = useState(true);
	const [loginLoading, setLoginLoading] = useState(false);

	// ⭐ Hydrate tokens on mount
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
		setLoginError(null); // clear previous error

		try {
			const tokens = await post('/api/token/', { username, password });

			if (!tokens || !tokens.access) {
				throw new Error('Invalid token response');
			}

			setTokens(tokens);
			setAccess(tokens.access);
			setRefreshToken(tokens.refresh || null);
			setIsAuthenticated(true);

			return tokens;
		} catch (err) {
			// ⭐ Persistent error
			setLoginError('Incorrect username or password.');
			return false;
		} finally {
			setLoginLoading(false);
		}
	};

	const logout = () => {
		clearTokens();
		setAccess(null);
		setRefreshToken(null);
		setIsAuthenticated(false);
		setLoginError(null); // clear persistent error
	};

	return {
		login,
		logout,
		refresh: async () => {},
		access,
		refreshToken,
		isAuthenticated,
		authLoading,
		loginLoading,
	};
}
