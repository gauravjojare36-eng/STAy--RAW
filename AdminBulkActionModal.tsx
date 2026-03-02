import React, { useState } from 'react';
import { Category } from '../../../types';

interface AdminBulkActionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onMove: (categoryId: number) => void;
    categories: Category[];
}

const AdminBulkActionModal: React.FC<AdminBulkActionModalProps> = ({ isOpen, onClose, onMove, categories }) => {
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

    const handleMove = () => {
        if (selectedCategory) {
            onMove(selectedCategory);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Move Products to Category</h2>
                    <select 
                        onChange={(e) => setSelectedCategory(Number(e.target.value))}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                        <option value="">Select a category</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>
                <div className="bg-gray-100 p-4 flex justify-end space-x-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                        Cancel
                    </button>
                    <button onClick={handleMove} className="px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600">
                        Move Products
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminBulkActionModal;
