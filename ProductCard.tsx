
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Product } from '../../types';
import StarRating from './StarRating';

interface ProductCardProps {
    product: Product;
    onQuickView?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    
    const [timeLeft, setTimeLeft] = useState<string>('');
    const [isDiscountActive, setIsDiscountActive] = useState(false);

    useEffect(() => {
        const checkDiscount = () => {
            if (product.discountPrice) {
                if (product.discountEndTime) {
                    const difference = new Date(product.discountEndTime).getTime() - new Date().getTime();
                    if (difference > 0) {
                        setIsDiscountActive(true);
                        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                        const minutes = Math.floor((difference / 1000 / 60) % 60);
                        const seconds = Math.floor((difference / 1000) % 60);
                        
                        if (days > 0) {
                             setTimeLeft(`${days}d ${hours}h ${minutes}m`);
                        } else {
                            setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
                        }
                    } else {
                        setIsDiscountActive(false);
                        setTimeLeft('');
                    }
                } else {
                    setIsDiscountActive(true);
                    setTimeLeft('');
                }
            } else {
                setIsDiscountActive(false);
                setTimeLeft('');
            }
        };

        checkDiscount();
        const timer = setInterval(checkDiscount, 1000);

        return () => clearInterval(timer);
    }, [product.discountPrice, product.discountEndTime]);

    const handleCardClick = () => {
        const path = product.isVip ? `/vip-store/product/${product.id}` : `/product/${product.id}`;
        navigate(path);
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (product.sizes && product.sizes.length > 0) {
            navigate(product.isVip ? `/vip-store/product/${product.id}` : `/product/${product.id}`);
        } else {
            const quantity = product.isVip ? 5 : 1;
            addToCart(product, quantity, "");
        }
    };
    return (
        <div onClick={handleCardClick} className="block cursor-pointer">
            <div className="bg-white shadow-md overflow-hidden flex flex-col group transition-shadow duration-300 hover:shadow-xl rounded-none">
                {/* Image Container */}
                <div className="relative overflow-hidden">
                    {product.isVip && (
                        <div className="absolute top-2 right-2 bg-black bg-opacity-60 p-1.5 rounded-full z-10 flex items-center justify-center" title="VIP Exclusive">
                            <i className="fas fa-crown text-yellow-400 text-xs"></i>
                        </div>
                    )}
                    {product.stock === 0 && (
                        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center z-10">
                            <span className="text-white font-bold text-lg bg-red-600 px-4 py-2">OUT OF STOCK</span>
                        </div>
                    )}
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    />
                    {onQuickView && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button 
                                onClick={(e) => { 
                                    e.preventDefault(); 
                                    onQuickView(product); 
                                }}
                                className="bg-white text-black px-4 py-2 font-semibold hover:bg-gray-200 transition-colors"
                            >
                                Quick View
                            </button>
                        </div>
                    )}
                </div>

                {/* Details Container */}
                <div className="p-3 flex-grow flex flex-col">
                    <h3 className="text-xs sm:text-sm font-semibold text-zinc-800" title={product.name}>
                        {product.name}
                    </h3>
                    
                    {/* Rating and Assured Badge */}
                    <div className="flex items-center my-1.5 gap-2">
                        <StarRating rating={product.rating} size="sm" />
                        {!product.isVip && product.isAssured && <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" alt="Assured" className="h-4" />}
                    </div>

                    {/* Price Section */}
                    <div className="mt-auto pt-2">
                        {isDiscountActive && product.discountPrice && product.discountPrice > 0 ? (
                            <div className="flex flex-col">
                                <div className="flex items-baseline gap-2">
                                    <p className="text-sm sm:text-base font-bold text-zinc-900">
                                        ₹{product.discountPrice.toLocaleString('en-IN')}
                                    </p>
                                    <p className="text-xs text-slate-500 line-through">
                                        ₹{product.price.toLocaleString('en-IN')}
                                    </p>
                                    <p className="text-xs font-semibold text-green-600">
                                        {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% off
                                    </p>
                                </div>
                                {timeLeft && (
                                    <div className="text-xs text-red-600 font-semibold mt-1 flex items-center gap-1">
                                        <i className="fas fa-clock"></i> Ends in: {timeLeft}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <p className="text-sm sm:text-base font-bold text-zinc-900">
                                ₹{product.price.toLocaleString('en-IN')}
                            </p>
                        )}
                    </div>
                </div>
            <div className="p-3 pt-0">
                    <button onClick={handleAddToCart} className="w-full bg-amber-500 text-black font-bold py-2 px-4 transform hover:scale-105 transition-transform duration-200 shadow-lg rounded-none">
                        Add to Bag
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
