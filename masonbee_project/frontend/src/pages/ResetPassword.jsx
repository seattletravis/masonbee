import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import './ResetPassword.css';

export default function ResetPassword() {
	const { uid, token } = useParams();
	const navigate = useNavigate();

	const [password, setPassword] = useState('');
	const [confirm, setConfirm] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const [strength, setStrength] = useState('');
	const [error, setError] = useState('');
	const [validToken, setValidToken] = useState(null);

	// -----------------------------
	// Validate token on mount
	// -----------------------------
	useEffect(() => {
		axios
			.post('/api/password-reset-verify/', { uid, token })
			.then((res) => setValidToken(true))
			.catch(() => setValidToken(false));
	}, [uid, token]);

	// -----------------------------
	// Password strength checker
	// -----------------------------
	const evaluateStrength = (pwd) => {
		if (pwd.length < 8) return 'Too short';
		if (!/[A-Z]/.test(pwd)) return 'Add uppercase';
		if (!/[a-z]/.test(pwd)) return 'Add lowercase';
		if (!/[0-9]/.test(pwd)) return 'Add number';
		if (!/[^A-Za-z0-9]/.test(pwd)) return 'Add special char';
		return 'Strong';
	};

	const handlePasswordChange = (e) => {
		const pwd = e.target.value;
		setPassword(pwd);
		setStrength(evaluateStrength(pwd));
		setError('');
	};

	const handleConfirmChange = (e) => {
		setConfirm(e.target.value);
		setError('');
	};

	// -----------------------------
	// Submit new password
	// -----------------------------
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (password !== confirm) {
			setError('Passwords do not match');
			return;
		}

		if (strength !== 'Strong') {
			setError('Password is not strong enough');
			return;
		}

		try {
			await axios.post('/api/password-reset-complete/', {
				uid,
				token,
				password,
			});

			navigate('/login?reset=success');
		} catch (err) {
			setError('Reset link expired or invalid');
		}
	};

	// -----------------------------
	// Render
	// -----------------------------
	if (validToken === false) {
		return <div className='container'>Invalid or expired reset link.</div>;
	}

	if (validToken === null) {
		return <div className='container'>Validating reset link…</div>;
	}

	return (
		<div className='container'>
			<h2>Reset Your Password</h2>

			<form onSubmit={handleSubmit} className='reset-form'>
				<label>New Password</label>
				<div className='password-wrapper'>
					<input
						type={showPassword ? 'text' : 'password'}
						value={password}
						onChange={handlePasswordChange}
						required
					/>
					<span
						className='toggle-eye'
						onClick={() => setShowPassword((prev) => !prev)}>
						{showPassword ? '🙈' : '👁️'}
					</span>
				</div>

				{password && (
					<div className={`strength ${strength === 'Strong' ? 'ok' : 'warn'}`}>
						Strength: {strength}
					</div>
				)}

				<label>Confirm Password</label>
				<input
					type={showPassword ? 'text' : 'password'}
					value={confirm}
					onChange={handleConfirmChange}
					required
				/>

				{error && <div className='error'>{error}</div>}

				<button
					type='submit'
					disabled={
						!password ||
						!confirm ||
						password !== confirm ||
						strength !== 'Strong'
					}>
					Reset Password
				</button>
			</form>
		</div>
	);
}
