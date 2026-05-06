// src/auth/AuthProvider.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import useAuth from './useAuth';
import { getPinnedGardens, getUserDefaultGarden } from '../api/gardens';

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
	// ⭐ Persistent login error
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

	// ⭐ Auth state from useAuth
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

	// ⭐ Garden state (this was missing)
	const [pinned, setPinned] = useState({});
	const [defaultGarden, setDefaultGarden] = useState(null);
	const hasPinnedGardens = Object.keys(pinned).length > 0;

	// ⭐ Bootstrap pinned + default gardens when authenticated
	useEffect(() => {
		if (!isAuthenticated) {
			setPinned({});
			setDefaultGarden(null);
			return;
		}

		async function bootstrap() {
			try {
				const pinnedData = await getPinnedGardens();
				setPinned(pinnedData || {});

				const defaultData = await getUserDefaultGarden();
				setDefaultGarden(defaultData || null);
			} catch {
				// Fail silently — UI will handle empty state
				setPinned({});
				setDefaultGarden(null);
			}
		}

		bootstrap();
	}, [isAuthenticated]);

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

		// Login error
		loginError,
		setLoginError,

		// ⭐ Garden state
		pinned,
		setPinned,
		defaultGarden,
		setDefaultGarden,
		hasPinnedGardens,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
	return useContext(AuthContext);
}
