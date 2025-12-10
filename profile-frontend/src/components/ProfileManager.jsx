// src/components/ProfileManager.jsx
import React, { useState, useEffect } from 'react';
import ProfileList from './ProfileList';
import ProfileForm from './ProfileForm';
import { getProfiles, getProfileTypes } from '../services/api';

const ProfileManager = () => {
    const [profiles, setProfiles] = useState([]);
    const [profileTypes, setProfileTypes] = useState([]);
    const [editingProfile, setEditingProfile] = useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        loadProfiles();
        loadProfileTypes();
    }, []);

    const loadProfiles = async () => {
        try {
            const data = await getProfiles();
            setProfiles(data);
        } catch (error) {
            console.error('Error loading profiles:', error);
        }
    };

    const loadProfileTypes = async () => {
        try {
            const data = await getProfileTypes();
            setProfileTypes(data);
        } catch (error) {
            console.error('Error loading profile types:', error);
        }
    };

    const handleEdit = (profile) => {
        setEditingProfile(profile);
        setShowForm(true);
    };

    const handleCreate = () => {
        setEditingProfile(null);
        setShowForm(true);
    };

    const handleFormClose = () => {
        setShowForm(false);
        setEditingProfile(null);
        loadProfiles();
    };

    return (
        <div className="text-white-100">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-white-100">Profiles</h2>
                <button
                    onClick={handleCreate}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Create New Profile
                </button>
            </div>

            {showForm && (
                <ProfileForm
                    profile={editingProfile}
                    profileTypes={profileTypes}
                    onClose={handleFormClose}
                    onSave={handleFormClose}
                />
            )}

            <ProfileList
                profiles={profiles}
                onEdit={handleEdit}
                onDelete={loadProfiles}
            />
        </div>
    );
};

export default ProfileManager;