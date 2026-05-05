// src/layout/MainLayout.jsx
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './MainLayout.css';

export default function MainLayout() {
	return (
		<div className='layout-container'>
			<Navbar />
			<main className='layout-content'>
				<Outlet />
			</main>
		</div>
	);
}
