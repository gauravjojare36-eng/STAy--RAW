
import React, { useState, useEffect } from 'react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useNavigate } from 'react-router-dom';

interface VipProductCardProps {
    product: Product;
}

const VipProductCard: React.FC<VipProductCardProps> = ({ product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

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
        navigate(`/vip-store/product/${product.id}`);
    };
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const isWishlisted = isInWishlist(product.id);

    const handleWishlistClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };
    
    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (product.sizes && product.sizes.length > 0) {
            navigate(`/vip-store/product/${product.id}`);
        } else {
            addToCart(product, 5, "");
        }
    };

    return (
        <div onClick={handleCardClick} className="bg-white overflow-hidden group relative border border-gray-200 hover:border-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-xl rounded-none flex flex-col h-full cursor-pointer">
                <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 tracking-widest z-10">VIP</div>
                <div className="aspect-square w-full flex items-center justify-center p-4 bg-gray-50">
                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 truncate">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
                    <div className="flex justify-between items-center mt-auto">
                        <div className="flex flex-col">
                            {isDiscountActive && product.discountPrice && product.discountPrice > 0 ? (
                                <>
                                    <div className="flex items-baseline gap-2">
                                        <p className="text-xl sm:text-2xl font-extrabold text-gray-900">₹{product.discountPrice.toLocaleString()}</p>
                                        <p className="text-sm text-gray-500 line-through">₹{product.price.toLocaleString()}</p>
                                    </div>
                                    {timeLeft && (
                                        <div className="text-xs text-red-600 font-semibold mt-1 flex items-center gap-1">
                                            <i className="fas fa-clock"></i> {timeLeft}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p className="text-xl sm:text-2xl font-extrabold text-gray-900">₹{product.price.toLocaleString()}</p>
                            )}
                        </div>
                        <div className="flex items-center">
                            <i className="fas fa-star text-yellow-400 mr-1"></i>
                            <span className="text-gray-800 font-bold">{product.rating}</span>
                        </div>
                    </div>
                </div>
                <div className="absolute top-2 right-2">
                    <button onClick={handleWishlistClick} className={`w-10 h-10 flex items-center justify-center transition-colors rounded-none ${isWishlisted ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-400 hover:text-red-500'}`}>
                        <i className={`${isWishlisted ? 'fas' : 'far'} fa-heart text-lg`}></i>
                    </button>
                </div>
                <div className="p-4 pt-0">
                    <button onClick={handleAddToCart} className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold py-2 px-4 transform hover:scale-105 transition-transform duration-200 shadow-lg rounded-none">
                        Add to Bag
                    </button>
                </div>
            </div>
    );
};

export default VipProductCard;
