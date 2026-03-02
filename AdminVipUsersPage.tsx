
import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import { User } from '../../../types';

const VipStatusToggle: React.FC<{ user: User; onToggle: (userId: number) => void; }> = ({ user, onToggle }) => (
    <button 
        onClick={() => onToggle(user.id)} 
        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${user.isVip ? 'bg-yellow-400' : 'bg-gray-300'}`}
        aria-label={`Toggle VIP status for ${user.name}`}
    >
        <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${user.isVip ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
);

const AdminVipUsersPage: React.FC = () => {
    const { getAllUsers, toggleUserVipStatus } = useAuth();
    const users = getAllUsers();

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h1 className="text-xl font-bold mb-4 flex items-center">
                <i className="fas fa-crown text-yellow-500 mr-3"></i>Manage VIP Users
            </h1>
            <p className="text-sm text-gray-600 mb-4">Toggle the switch to grant or revoke VIP status for a user.</p>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">User ID</th>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Email</th>
                            <th scope="col" className="px-6 py-3">VIP Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4">{user.id}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                                <td className="px-6 py-4">{user.email}</td>
                                <td className="px-6 py-4">
                                    <VipStatusToggle user={user} onToggle={toggleUserVipStatus} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminVipUsersPage;
