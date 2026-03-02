import React from 'react';
import { Product } from '../../types';
import StarRating from './StarRating';
import { Link } from 'react-router-dom';

interface QuickViewModalProps {
    product: Product | null;
    onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
    if (!product) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white shadow-xl w-full max-w-3xl flex flex-col md:flex-row overflow-hidden" onClick={(e) => e.stopPropagation()}>
                <div className="w-full md:w-1/2">
                    <img src={product.image} alt={product.name} className="w-full h-64 md:h-full object-cover" />
                </div>
                <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h2>
                        <div className="flex items-center mb-4">
                            <StarRating rating={product.rating} />
                            <span className="text-sm text-gray-500 ml-2">({product.reviewCount} reviews)</span>
                        </div>
                        {product.discountPrice ? (
                            <div className="flex items-baseline gap-2 mb-4">
                                <p className="text-2xl font-bold text-zinc-900">₹{product.discountPrice.toLocaleString('en-IN')}</p>
                                <p className="text-md text-slate-500 line-through">₹{product.price.toLocaleString('en-IN')}</p>
                                <p className="text-sm font-semibold text-green-600">{Math.round(((product.price - product.discountPrice) / product.price) * 100)}% off</p>
                            </div>
                        ) : (
                            <p className="text-2xl font-bold text-zinc-900 mb-4">₹{product.price.toLocaleString('en-IN')}</p>
                        )}
                        <p className="text-gray-600 text-sm mb-6">{product.description}</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <Link to={`/product/${product.id}`} className="bg-amber-500 text-black px-6 py-2 font-semibold hover:bg-amber-600 transition-colors">View Full Details</Link>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                            <i className="fas fa-times text-2xl"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickViewModal;
