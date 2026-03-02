
import React, { useState } from 'react';
import { useData } from '../../../context/DataContext';
import { Category } from '../../../types';
import AdminCategoryModal from './AdminCategoryModal';

const AdminCategoriesPage: React.FC = () => {
    const { 
        categories, addCategory, updateCategory, deleteCategory,
        vipCategories, addVipCategory, updateVipCategory, deleteVipCategory 
    } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [categoryToEdit, setCategoryToEdit] = useState<Category | null>(null);
    const [activeTab, setActiveTab] = useState<'regular' | 'vip'>('regular');

    const handleOpenAddModal = () => {
        setCategoryToEdit(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (category: Category) => {
        setCategoryToEdit(category);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCategoryToEdit(null);
    };

    const handleSaveCategory = (categoryData: { name: string; image: string; }) => {
        if (activeTab === 'regular') {
            if (categoryToEdit) {
                updateCategory(categoryToEdit.id, categoryData);
            } else {
                addCategory(categoryData);
            }
        } else {
            if (categoryToEdit) {
                updateVipCategory(categoryToEdit.id, categoryData);
            } else {
                addVipCategory(categoryData);
            }
        }
        handleCloseModal();
    };

    const handleDelete = (categoryId: number, categoryName: string) => {
        if (window.confirm(`Are you sure you want to delete the category "${categoryName}"? This action cannot be undone.`)) {
            if (activeTab === 'regular') {
                deleteCategory(categoryId);
            } else {
                deleteVipCategory(categoryId);
            }
        }
    };

    const currentCategories = activeTab === 'regular' ? categories : vipCategories;

    return (
        <>
            <AdminCategoryModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={(data) => handleSaveCategory(data)}
                categoryToEdit={categoryToEdit}
            />
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                    <h1 className="text-xl font-bold">Manage Categories</h1>
                    
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        <button 
                            onClick={() => setActiveTab('regular')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'regular' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            Regular Store
                        </button>
                        <button 
                            onClick={() => setActiveTab('vip')}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'vip' ? 'bg-white shadow-sm text-amber-600' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            <i className="fas fa-crown mr-1 text-xs"></i> VIP Store
                        </button>
                    </div>

                    <button onClick={handleOpenAddModal} className={`${activeTab === 'vip' ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'} text-white px-4 py-2 rounded-lg font-semibold transition-colors`}>
                        <i className="fas fa-plus mr-2"></i>Add {activeTab === 'vip' ? 'VIP' : ''} Category
                    </button>
                </div>

                {currentCategories.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Image</th>
                                    <th scope="col" className="px-6 py-3">Category Name</th>
                                    <th scope="col" className="px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentCategories.map(category => (
                                    <tr key={category.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <img src={category.image} alt={category.name} className="w-16 h-16 object-cover rounded-md" />
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">{category.name}</td>
                                        <td className="px-6 py-4 flex space-x-2">
                                            <button onClick={() => handleOpenEditModal(category)} className="text-blue-500 hover:text-blue-700" title="Edit Category">
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button onClick={() => handleDelete(category.id, category.name)} className="text-red-500 hover:text-red-700" title="Delete Category">
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <i className={`fas ${activeTab === 'vip' ? 'fa-crown' : 'fa-tags'} text-6xl text-gray-300 mb-4`}></i>
                        <h3 className="text-lg font-semibold text-gray-700">No {activeTab === 'vip' ? 'VIP' : ''} categories found</h3>
                        <p className="text-gray-500 mt-1">Get started by adding your first {activeTab === 'vip' ? 'VIP' : ''} product category.</p>
                        <button onClick={handleOpenAddModal} className={`mt-4 ${activeTab === 'vip' ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'} text-white px-5 py-2.5 rounded-lg font-semibold transition-colors`}>
                            Add First Category
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default AdminCategoriesPage;
