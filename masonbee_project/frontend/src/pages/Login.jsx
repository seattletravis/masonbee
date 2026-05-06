// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import PublicHeader from '../layout/PublicHeader';
import './Login.css';

export default function Login() {
	const { login, loginLoading, loginError, setLoginError } = useAuthContext();
	const navigate = useNavigate();

	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');

	async function handleSubmit(e) {
		e.preventDefault();

		const result = await login(username, password);

		if (result === false) {
			// ⭐ loginError already set in AuthProvider
			return;
		}

		navigate('/dashboard', { replace: true });
	}

	return (
		<div className='landing-wrapper'>
			{/* Public Header at the top */}
			<PublicHeader />

			<div className='login-container'>
				<h2 className='login-title'>Sign In</h2>

				<form className='login-form' onSubmit={handleSubmit} autoComplete='on'>
					<input
						type='text'
						name='username'
						placeholder='Username'
						value={username}
						onChange={(e) => {
							setUsername(e.target.value);
							setLoginError(null);
						}}
						className='login-input'
						autoComplete='username'
						disabled={loginLoading}
						required
					/>

					<input
						type='password'
						name='password'
						placeholder='Password'
						value={password}
						onChange={(e) => {
							setPassword(e.target.value);
							setLoginError(null);
						}}
						className='login-input'
						autoComplete='current-password'
						disabled={loginLoading}
						required
					/>

					{/* ⭐ THIS NOW PERSISTS THROUGH REMOUNTS */}
					{loginError && <div className='login-error'>{loginError}</div>}

					<button
						type='submit'
						className='login-button'
						disabled={loginLoading}>
						{loginLoading ? 'Signing in...' : 'Login'}
					</button>
				</form>

				<p className='login-footer'>
					Don’t have an account? <Link to='/register'>Create one</Link>
				</p>
				<p className='login-forgot'>
					<Link to='/forgot-password'>Forgot your password?</Link>
				</p>
			</div>
		</div>
	);
}
