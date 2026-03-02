
import React, { useState } from 'react';
import { useData } from '../../../context/DataContext';
import { Product } from '../../../types';
import AdminAddProductModal from './AdminAddProductModal';
import AdminEditProductModal from './AdminEditProductModal';

import AdminBulkActionModal from './AdminBulkActionModal';

const AdminVipProductsPage: React.FC = () => {
    const { vipProducts, vipCategories, addProduct, deleteProduct, updateProduct, bulkDeleteProducts, bulkMoveProducts } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);
    const [productToEdit, setProductToEdit] = useState<Product | null>(null);
    const [selectedProducts, setSelectedProducts] = useState<number[]>([]);

    const getCategoryName = (catId: number) => {
        return vipCategories.find(c => c.id === catId)?.name || 'N/A';
    };

    const handleAddProduct = (productData: Omit<Product, 'id' | 'created_at' | 'rating' | 'reviewCount' | 'isAssured'>) => {
        addProduct({ ...productData, isVip: true });
        setIsModalOpen(false);
    };

    const handleOpenEditModal = (product: Product) => {
        setProductToEdit(product);
        setIsEditModalOpen(true);
    };
    
    const handleUpdateProduct = (productId: number, productData: Partial<Omit<Product, 'id' | 'created_at'>>) => {
        updateProduct(productId, { ...productData, isVip: true });
        setIsEditModalOpen(false);
    };

    const handleSelectProduct = (productId: number) => {
        setSelectedProducts(prev => 
            prev.includes(productId) 
                ? prev.filter(id => id !== productId) 
                : [...prev, productId]
        );
    };

    const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.checked) {
            setSelectedProducts(vipProducts.map(p => p.id));
        } else {
            setSelectedProducts([]);
        }
    };

    const handleDeleteProduct = (productId: number, productName: string) => {
        if (window.confirm(`Are you sure you want to delete VIP product "${productName}"? This action cannot be undone.`)) {
            deleteProduct(productId);
        }
    };

    const handleBulkDelete = () => {
        if (window.confirm(`Are you sure you want to delete ${selectedProducts.length} selected products? This action cannot be undone.`)) {
            bulkDeleteProducts(selectedProducts);
            setSelectedProducts([]);
        }
    };

    const handleBulkMove = (categoryId: number) => {
        bulkMoveProducts(selectedProducts, categoryId);
        setSelectedProducts([]);
        setIsMoveModalOpen(false);
    };

    return (
        <>
            <AdminBulkActionModal
                isOpen={isMoveModalOpen}
                onClose={() => setIsMoveModalOpen(false)}
                onMove={handleBulkMove}
                categories={vipCategories}
            />
            <AdminAddProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onProductAdd={handleAddProduct}
                isVip={true}
            />
            {productToEdit && (
                 <AdminEditProductModal
                    isOpen={isEditModalOpen}
                    onClose={() => setIsEditModalOpen(false)}
                    onProductUpdate={handleUpdateProduct}
                    product={productToEdit}
                />
            )}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                    <h1 className="text-xl font-bold flex items-center"><i className="fas fa-gem text-yellow-500 mr-3"></i>Manage VIP Products</h1>
                    {selectedProducts.length > 0 && (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-semibold">{selectedProducts.length} selected</span>
                            <button onClick={handleBulkDelete} className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600">Bulk Delete</button>
                            <button onClick={() => setIsMoveModalOpen(true)} className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600">Move Category</button>
                        </div>
                    )}
                    <button onClick={() => setIsModalOpen(true)} className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-600 w-full sm:w-auto">
                        <i className="fas fa-plus mr-2"></i>Add VIP Product
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="p-4">
                                    <div className="flex items-center">
                                        <input type="checkbox" onChange={handleSelectAll} checked={selectedProducts.length === vipProducts.length && vipProducts.length > 0} className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500" />
                                    </div>
                                </th>
                                <th scope="col" className="px-6 py-3">Image</th>
                                <th scope="col" className="px-6 py-3">Product Name</th>
                                <th scope="col" className="px-6 py-3">Category</th>
                                <th scope="col" className="px-6 py-3">Price</th>
                                <th scope="col" className="px-6 py-3">Stock</th>
                                <th scope="col" className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {vipProducts.map(product => (
                                <tr key={product.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="w-4 p-4">
                                        <div className="flex items-center">
                                            <input type="checkbox" checked={selectedProducts.includes(product.id)} onChange={() => handleSelectProduct(product.id)} className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-md" />
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
                                    <td className="px-6 py-4">{getCategoryName(product.cat_id)}</td>
                                    <td className="px-6 py-4">₹{product.price.toLocaleString('en-IN')}</td>
                                    <td className="px-6 py-4">{product.stock}</td>
                                    <td className="px-6 py-4 flex space-x-2">
                                        <button onClick={() => handleOpenEditModal(product)} className="text-blue-500 hover:text-blue-700"><i className="fas fa-edit"></i></button>
                                        <button onClick={() => handleDeleteProduct(product.id, product.name)} className="text-red-500 hover:text-red-700"><i className="fas fa-trash"></i></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {vipProducts.length === 0 && (
                        <div className="text-center py-10">
                            <p className="text-gray-500">No VIP products found.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminVipProductsPage;
