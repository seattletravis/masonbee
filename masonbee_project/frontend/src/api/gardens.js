// src/api/gardens.js
import { get, post, put, del } from './client';

// Always return [] or null-safe values so UI never crashes

export async function getWatchedGardens() {
	const response = await get('/gardens/watched/');
	return response?.data ?? [];
}

export async function getGardens(params = {}) {
	const response = await get('/gardens/', { params });
	return response ?? [];
}

export async function getGarden(id) {
	const response = await get(`/gardens/${id}/`);
	return response ?? null;
}

export async function getUserDefaultGarden() {
	const response = await get('/api/gardens/default/');
	return response ?? null;
}

export function createGarden(data) {
	return post('/gardens/', data);
}

export function updateGarden(id, data) {
	return put(`/gardens/${id}/`, data);
}

export function deleteGarden(id) {
	return del(`/gardens/${id}/`);
}

// --- PIN / UNPIN / SET DEFAULT ---

export async function pinGarden(id) {
	return post(`/api/gardens/${id}/pin/`);
}

export async function unpinGarden(id) {
	return del(`/api/gardens/${id}/unpin/`);
}

export async function setDefaultGardenAPI(id) {
	return post('/api/gardens/default/', { garden_id: id });
}

export async function getPinnedGardens() {
	const response = await get('/api/gardens/watched/');
	return response ?? [];
}
