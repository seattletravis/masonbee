// src/pages/ResetPassword.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { post } from '../api/client';
import './Login.css';

export default function ResetPassword() {
	const { uid, token } = useParams();
	const navigate = useNavigate();

	const [valid, setValid] = useState(null);
	const [password, setPassword] = useState('');
	const [status, setStatus] = useState(null);

	useEffect(() => {
		async function verify() {
			try {
				await post('/api/password-reset-verify/', { uid, token });
				setValid(true);
			} catch {
				setValid(false);
			}
		}
		verify();
	}, [uid, token]);

	async function handleSubmit(e) {
		e.preventDefault();
		setStatus(null);

		try {
			await post('/api/password-reset-complete/', {
				uid,
				token,
				password,
			});
			navigate('/login?reset=success');
		} catch {
			setStatus('error');
		}
	}

	if (valid === null) return null;

	if (!valid)
		return (
			<div className='login-container'>
				<h2 className='login-title'>Invalid or expired link</h2>
			</div>
		);

	return (
		<div className='login-container'>
			<h2 className='login-title'>Choose a New Password</h2>

			<form className='login-form' onSubmit={handleSubmit}>
				<input
					type='password'
					placeholder='New password'
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className='login-input'
					required
				/>

				{status === 'error' && (
					<div className='login-error'>Something went wrong.</div>
				)}

				<button type='submit' className='login-button'>
					Reset Password
				</button>
			</form>
		</div>
	);
}
