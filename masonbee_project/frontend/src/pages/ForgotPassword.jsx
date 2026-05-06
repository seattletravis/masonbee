// src/pages/ForgotPassword.jsx
import { useState } from 'react';
import { post } from '../api/client';
import PublicHeader from '../layout/PublicHeader';
import './Login.css';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [status, setStatus] = useState(null);

	async function handleSubmit(e) {
		e.preventDefault();
		setStatus(null);

		try {
			const res = await post('/api/password-reset-request/', { email });

			if (res.exists === false) {
				setStatus('notfound');
			} else {
				setStatus('sent');
			}
		} catch (err) {
			setStatus('error');
		}
	}

	return (
		<div className='landing-wrapper'>
			{/* Public Header at the top */}
			<PublicHeader />
			<div className='login-container'>
				<h2 className='login-title'>Reset Password</h2>
				<p className='login-message'>
					Enter your email address to be sent a reset password link.
				</p>
				{status === 'success' ? (
					<p className='login-success'>
						A reset password link has been sent to your email. If you don't see
						it, Please check your junk folder.
					</p>
				) : (
					<form className='login-form' onSubmit={handleSubmit}>
						<input
							type='email'
							placeholder='Email address'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className='login-input'
							required
						/>

						{status === 'error' && (
							<div className='login-error'>
								Something went wrong. Try again.
							</div>
						)}

						{status === 'notfound' && (
							<div className='login-error'>
								No account exists with that email.
							</div>
						)}

						{status === 'sent' && (
							<div className='login-success'>
								A reset link has been sent to your email. If you don't see it,
								Please check your junk folder.
							</div>
						)}

						<button type='submit' className='login-button'>
							Send Reset Link
						</button>
					</form>
				)}
				<p className='register-footer'>
					Back to, <a href='/login'>Login</a>
				</p>
			</div>
		</div>
	);
}
