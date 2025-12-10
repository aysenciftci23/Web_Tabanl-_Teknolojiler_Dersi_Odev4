// src/services/api.js
import axios from 'axios';

const API_BASE = 'http://localhost:3000';

const api = axios.create({
    baseURL: API_BASE,
});

export const getProfiles = async () => {
    const response = await api.get('/profiles');
    return response.data;
};

export const getProfileTypes = async () => {
    const response = await api.get('/profileTypes');
    return response.data;
};

export const createProfile = async (profileData) => {
    const response = await api.post('/profiles', profileData);
    return response.data;
};

export const updateProfile = async (id, profileData) => {
    const response = await api.patch(`/profiles/${id}`, profileData);
    return response.data;
};

export const deleteProfile = async (id) => {
    const response = await api.delete(`/profiles/${id}`);
    return response.data;
};