
import React, { useState, FormEvent, useEffect, ChangeEvent } from 'react';
import { useData } from '../../../context/DataContext';
import { generateProductImage } from '../../../services/geminiService';
import { Product } from '../../../types';
import LoadingSpinner from '../../common/LoadingSpinner';

interface AdminEditProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onProductUpdate: (productId: number, productData: Partial<Omit<Product, 'id' | 'created_at'>>) => void;
    product: Product;
}

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

const AdminEditProductModal: React.FC<AdminEditProductModalProps> = ({ isOpen, onClose, onProductUpdate, product }) => {
    const { categories, vipCategories } = useData();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [discountPrice, setDiscountPrice] = useState('');
    const [discountEndTime, setDiscountEndTime] = useState('');
    const [stock, setStock] = useState('');
    const [catId, setCatId] = useState('');
    const [images, setImages] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    
    const categorySource = product.isVip ? vipCategories : categories;

    useEffect(() => {
        if (product) {
            setName(product.name || '');
            setDescription(product.description || '');
            setPrice(product.price?.toString() || '');
            setDiscountPrice(product.discountPrice?.toString() || '');
            setDiscountEndTime(product.discountEndTime || '');
            setStock(product.stock?.toString() || '');
            setCatId(product.cat_id?.toString() || '');
            setImages(product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []));
            setSelectedSizes(product.sizes || []);
        }
    }, [product]);

    const handleImageGeneration = async () => {
        if (!name) {
            alert('Please enter a product name first to generate an image.');
            return;
        }
        if (images.length >= 5) {
            alert('You can only add up to 5 images.');
            return;
        }
        setIsGenerating(true);
        try {
            const generatedImage = await generateProductImage(name);
            setImages(prev => [...prev, generatedImage]);
        } catch (error) {
            console.error("Image generation failed:", error);
            alert("Sorry, we couldn't generate an image. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const newImages = Array.from(e.target.files);
            if (images.length + newImages.length > 5) {
                alert('You can only add up to 5 images in total.');
                return;
            }
            
            newImages.forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImages(prev => {
                        if (prev.length < 5) {
                            return [...prev, reader.result as string];
                        }
                        return prev;
                    });
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeImage = (index: number) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleSizeChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = e.target;
        setSelectedSizes(prev => 
            checked ? [...prev, value] : prev.filter(size => size !== value)
        );
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (images.length === 0) {
            alert('At least one product image is required.');
            return;
        }
        onProductUpdate(product.id, {
            name,
            description,
            price: parseFloat(price),
            discountPrice: discountPrice ? parseFloat(discountPrice) : undefined,
            discountEndTime: discountEndTime || undefined,
            stock: parseInt(stock, 10),
            cat_id: parseInt(catId, 10),
            image: images[0],
            images: images,
            sizes: selectedSizes,
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Edit {product.isVip && 'VIP'} Product</h2>
                        <div className="space-y-4">
                            <input type="text" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
                            <textarea placeholder="Product Description" value={description} onChange={(e) => setDescription(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                <input type="number" placeholder="Discount Price (Optional)" value={discountPrice} onChange={(e) => setDiscountPrice(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
                            </div>
                            {discountPrice && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Discount Expiration (Optional)</label>
                                    <input 
                                        type="datetime-local" 
                                        value={discountEndTime} 
                                        onChange={(e) => setDiscountEndTime(e.target.value)} 
                                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" 
                                    />
                                </div>
                            )}
                             <input type="number" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
                            <select value={catId} onChange={(e) => setCatId(e.target.value)} required className="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                                {categorySource.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                            </select>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Available Sizes</label>
                                <div className="flex flex-wrap gap-x-4 gap-y-2">
                                    {SIZES.map(size => (
                                        <label key={size} className="flex items-center space-x-2 cursor-pointer">
                                            <input 
                                                type="checkbox"
                                                value={size}
                                                checked={selectedSizes.includes(size)}
                                                onChange={handleSizeChange}
                                                className="h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                                            />
                                            <span>{size}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="p-4 bg-gray-50 rounded-lg border">
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-semibold">Product Images ({images.length}/5)</h3>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-wrap gap-4">
                                        {images.map((img, index) => (
                                            <div key={index} className="relative w-24 h-24 bg-gray-200 rounded-md flex items-center justify-center overflow-hidden flex-shrink-0 border border-gray-300">
                                                <img src={img} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                                                <button 
                                                    type="button" 
                                                    onClick={() => removeImage(index)}
                                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 shadow-sm"
                                                >
                                                    <i className="fas fa-times"></i>
                                                </button>
                                                {index === 0 && (
                                                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-[10px] text-center py-0.5">
                                                        Primary
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                        {isGenerating && (
                                            <div className="w-24 h-24 bg-gray-200 rounded-md flex items-center justify-center overflow-hidden flex-shrink-0 border border-gray-300">
                                                <LoadingSpinner />
                                            </div>
                                        )}
                                        {images.length < 5 && !isGenerating && (
                                            <div className="w-24 h-24 bg-gray-100 rounded-md flex items-center justify-center border-2 border-dashed border-gray-300 text-gray-400">
                                                <i className="fas fa-image text-2xl"></i>
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-center sm:text-left">
                                        <p className="text-sm text-gray-500 mb-2">Generate an image with AI or upload your own (up to 5).</p>
                                        <div className="flex flex-col sm:flex-row gap-2">
                                            <button type="button" onClick={handleImageGeneration} disabled={isGenerating || !name || images.length >= 5} className="flex-1 bg-amber-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-amber-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                                                {isGenerating ? 'Generating...' : 'Generate ✨'}
                                            </button>
                                            <label htmlFor="edit-image-upload" className={`flex-1 cursor-pointer px-4 py-2 rounded-lg font-semibold transition-colors text-center inline-block ${images.length >= 5 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>
                                                Upload
                                            </label>
                                            <input id="edit-image-upload" type="file" accept="image/*" multiple className="hidden" onChange={handleFileChange} disabled={images.length >= 5} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-100 p-4 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-gray-800 text-white rounded-lg font-semibold hover:bg-black">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminEditProductModal;
