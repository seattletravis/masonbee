import './CheckEmail.css';
import PublicHeader from '../layout/PublicHeader';

export default function CheckEmail() {
	return (
		<div className='landing-wrapper'>
			{/* Public Header at the top */}
			<PublicHeader />
			<div className='checkemail-container'>
				<h2 className='checkemail-title'>Verify Your Email</h2>

				<p className='checkemail-message'>
					We’ve sent a verification link to your email address. Please open your
					inbox and click the link to activate your account.
				</p>

				<p className='checkemail-subtext'>
					Didn’t receive the email? Please check the junk folder.
				</p>
			</div>
		</div>
	);
}
