// src/components/ProfileForm.jsx
import React, { useState, useEffect } from 'react';
import { createProfile, updateProfile } from '../services/api';

const ProfileForm = ({ profile, profileTypes, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        profileType: '',
        photo: ''
    });

    useEffect(() => {
        if (profile) {
            setFormData({
                username: profile.username || '',
                email: profile.email || '',
                password: '',
                confirmPassword: '',
                profileType: profile.profileType?.name || '',
                photo: profile.photo || ''
            });
        }
    }, [profile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert('Password and confirm password do not match!');
            return;
        }

        try {
            const submitData = {
                username: formData.username,
                email: formData.email,
                profileType: formData.profileType,
                photo: formData.photo || null
            };

            if (formData.password) {
                submitData.password = formData.password;
                submitData.confirmPassword = formData.confirmPassword;
            }

            if (profile) {
                await updateProfile(profile.id, submitData);
            } else {
                await createProfile(submitData);
            }

            onSave();
        } catch (error) {
            console.error('Error saving profile:', error);
            alert('Error saving profile: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-10 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">
                    {profile ? 'Edit Profile' : 'Create Profile'}
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-900 text-sm font-bold mb-2">Username</label>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-blue-200"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-900 text-sm font-bold mb-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-blue-200"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-900 text-sm font-bold mb-2">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-blue-200"
                            placeholder={profile ? 'Leave blank to keep current' : ''}
                            required={!profile}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-900 text-sm font-bold mb-2">Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-blue-200"
                            required={!profile}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-900 text-sm font-bold mb-2">Profile Type</label>
                        <select
                            name="profileType"
                            value={formData.profileType}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-blue-200"
                            required
                        >
                            <option value="">Select Profile Type</option>
                            {profileTypes.map(type => (
                                <option key={type.id} value={type.name}>
                                    {type.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-900 text-sm font-bold mb-2">Photo URL</label>
                        <input
                            type="url"
                            name="photo"
                            value={formData.photo}
                            onChange={handleChange}
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-blue-200"
                            placeholder="https://i.pravatar.cc/"
                        />
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        >
                            {profile ? 'Update' : 'Create'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProfileForm;