// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AuthProvider from './auth/AuthProvider';
import ProtectedRoute from './auth/ProtectedRoute';
import MainLayout from './layout/MainLayout';

import Login from './pages/Login';
import Register from './pages/Register';
import LandingPage from './pages/LandingPage';

import Dashboard from './pages/Dashboard';
import Journal from './pages/Journal';
import MyGardensPage from './pages/MyGardensPage';
import GardenFinderPage from './pages/GardenFinderPage';
import ViewOneGardenPage from './pages/ViewOneGardenPage';
import MyProfilePage from './pages/MyProfilePage';
import MasonBeeForecasting from './pages/MasonBeeForecasting';
import MasonBeeFinder from './pages/MasonBeeFinder';
import ResourcesPage from './pages/ResourcesPage';
import BeehousePage from './pages/BeehousePage';

import CheckEmail from './pages/CheckEmail';
import EmailVerified from './pages/EmailVerified';
import AboutPage from './pages/AboutPage';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

import 'leaflet/dist/leaflet.css';

export default function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<Routes>
					{/* 🌼 PUBLIC ROUTES (no wrappers, no layout) */}
					<Route path='/login' element={<Login />} />
					<Route path='/register' element={<Register />} />
					<Route path='/' element={<LandingPage />} />
					<Route path='/forgot-password' element={<ForgotPassword />} />
					<Route
						path='/reset-password/:uid/:token'
						element={<ResetPassword />}
					/>

					{/* 🔒 AUTHENTICATED ROUTES */}
					<Route
						element={
							<ProtectedRoute>
								<MainLayout />
							</ProtectedRoute>
						}>
						<Route path='/dashboard' element={<Dashboard />} />
						<Route path='/journal' element={<Journal />} />
						<Route path='/gardens/:id' element={<ViewOneGardenPage />} />
						<Route path='/my-gardens' element={<MyGardensPage />} />
						<Route path='/profile' element={<MyProfilePage />} />
						<Route path='/forecasting' element={<MasonBeeForecasting />} />
						<Route path='/finder' element={<MasonBeeFinder />} />
						<Route path='/resources' element={<ResourcesPage />} />
						<Route path='/beehouse' element={<BeehousePage />} />
						<Route path='/garden/:id/journal' element={<Journal />} />
						<Route path='/garden-finder' element={<GardenFinderPage />} />
					</Route>

					{/* 🌱 PUBLIC INFO PAGES (not protected, not in MainLayout) */}
					<Route path='/check-email' element={<CheckEmail />} />
					<Route path='/email-verified' element={<EmailVerified />} />
					<Route path='/about' element={<AboutPage />} />
				</Routes>
			</BrowserRouter>
		</AuthProvider>
	);
}
