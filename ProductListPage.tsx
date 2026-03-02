


import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useData } from '../../../context/DataContext';
import ProductCard from '../../common/ProductCard';
import useSEO from '../../../hooks/useSEO';

const ProductListPage: React.FC = () => {
    const { categoryId } = useParams<{ categoryId: string }>();
    const { categories, getProductsByCategoryId } = useData();
    const [sort, setSort] = useState<'new' | 'price_asc' | 'price_desc'>('new');
    
    const category = categories.find(c => c.id === Number(categoryId));
    
    useSEO(
        category ? `Shop ${category.name} | STAY RAW` : 'Products | STAY RAW',
        category ? `Explore our collection of ${category.name}. Find the best deals on high-quality ${category.name} at STAY RAW.` : 'Browse all products at STAY RAW.',
        category ? `STAY RAW, ${category.name}, online shopping, buy ${category.name}` : 'STAY RAW, products, all products'
    );
    
    const products = getProductsByCategoryId(Number(categoryId));

    const processedProducts = useMemo(() => {
        const filtered = [...products];

        // Apply sorting
        switch (sort) {
            case 'price_asc':
                filtered.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
                break;
            case 'price_desc':
                filtered.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
                break;
            case 'new':
            default:
                filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
                break;
        }
        return filtered;
    }, [products, sort]);

    if (!category) {
        return <div className="p-4 text-center text-red-500">Category not found.</div>;
    }

    return (
        <div className="p-4">
            <div className="flex-1">
                <div className="bg-white p-2 shadow-sm mb-4 rounded-none">
                    <div className="flex justify-between items-center">
                        <h1 className="text-xl font-bold">{category.name} <span className="text-sm font-normal text-gray-500">({processedProducts.length} products)</span></h1>
                        <select 
                            value={sort}
                            onChange={(e) => setSort(e.target.value as 'new' | 'price_asc' | 'price_desc')}
                            className="p-2 border bg-gray-50 text-sm focus:outline-none rounded-none"
                        >
                            <option value="new">Newest First</option>
                            <option value="price_asc">Price -- Low to High</option>
                            <option value="price_desc">Price -- High to Low</option>
                        </select>
                    </div>
                </div>
                {processedProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {processedProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-white shadow-sm rounded-none">
                        <p className="text-gray-500">No products match your filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductListPage;
