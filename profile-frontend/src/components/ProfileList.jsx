// src/components/ProfileList.jsx
import React from 'react';
import { deleteProfile } from '../services/api';

const ProfileList = ({ profiles, onEdit, onDelete }) => {
    const handleDelete = async (id) => {
        if (window.confirm('🗑️ Are you sure you want to delete this profile?')) {
            try {
                await deleteProfile(id);
                onDelete();
            } catch (error) {
                console.error('Error deleting profile:', error);
                alert('❌ Error deleting profile');
            }
        }
    };

    if (!profiles || profiles.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg">
                <div className="text-8xl mb-4">🔭</div>
                <p className="text-xl font-semibold text-gray-700">No profiles found</p>
                <p className="text-gray-900 mt-2">Click "Create New Profile" to get started!</p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden shadow-2xl rounded-2xl border-2 border-blue-100">
            <div className="overflow-x-auto">
                <table className="w-full min-w-full">
                    <thead className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">ID</th>
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">USERNAME</th>
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">EMAIL</th>
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">PROFILE TYPE</th>
                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">PHOTO</th>
                            <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {profiles.map((profile, index) => (
                            <tr
                                key={profile.id}
                                className={`transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:scale-[1.01] ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                    }`}
                            >
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <span className="text-sm font-bold text-gray-900 bg-blue-100 px-3 py-1 rounded-full">
                                            #{profile.id}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <span className="text-sm font-semibold text-gray-900">
                                            {profile.username}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-700 flex items-center">
                                        <span className="mr-2">📧</span>
                                        {profile.email}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="text-sm text-gray-700 flex items-center">
                                        {profile.profileType?.name || 'N/A'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {profile.photo ? (
                                        <img
                                            src={profile.photo}
                                            alt={profile.username}
                                            className="w-14 h-14 rounded-full object-cover border-4 border-blue-300 shadow-lg hover:scale-110 transition-transform duration-200"
                                        />
                                    ) : (
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-2xl border-4 border-gray-300">

                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => onEdit(profile)}
                                            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-200 transform hover:scale-105 flex items-center gap-1"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(profile.id)}
                                            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-200 transform hover:scale-105 flex items-center gap-1"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Footer */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 border-t-2 border-blue-200">
                <p className="text-sm text-gray-600 font-semibold">
                    📊 Total Profiles: <span className="text-blue-600 font-bold">{profiles.length}</span>
                </p>
            </div>
        </div>
    );
};

export default ProfileList;