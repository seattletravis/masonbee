// src/pages/Login.jsx
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import './Login.css';

export default function Login() {
	const { login, loginLoading, loginError } = useAuthContext();
	const navigate = useNavigate();

	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [localError, setLocalError] = useState(null);

	useEffect(() => {
		document.title = 'Login';
		setLocalError(localStorage.getItem('loginError'));
	}, []);

	useEffect(() => {
		setLocalError(loginError);
	}, [loginError]);

	async function handleSubmit(event) {
		event.preventDefault();
		localStorage.removeItem('loginError');
		setLocalError(null);

		try {
			const result = await login(username, password);

			if (result !== false) {
				navigate('/dashboard', { replace: true });
			}
		} catch (err) {
			console.error('FETCH ERROR:', err);
			throw err;
		}
	}

	return (
		<div className='login-container'>
			<h2 className='login-title'>Sign In</h2>

			<form onSubmit={handleSubmit} className='login-form'>
				<input
					type='text'
					placeholder='Username'
					value={username}
					onChange={(e) => setUsername(e.target.value)}
					className='login-input'
					autoComplete='username'
					disabled={loginLoading}
					required
				/>

				<input
					type='password'
					placeholder='Password'
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className='login-input'
					autoComplete='current-password'
					disabled={loginLoading}
					required
				/>

				{localError && <p className='login-error'>{localError}</p>}

				<button type='submit' className='login-button' disabled={loginLoading}>
					{loginLoading ? 'Signing in...' : 'Login'}
				</button>
			</form>

			<p className='login-footer'>
				Don’t have an account? <Link to='/register'>Create one</Link>
			</p>
		</div>
	);
}
