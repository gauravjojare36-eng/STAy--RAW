import React, { useState, FormEvent, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useData } from '../../../context/DataContext';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';
import { useAuth } from '../../../context/AuthContext';

import StarRating from '../../common/StarRating';
import { Review } from '../../../types';
import ProductCard from '../../common/ProductCard';
import VipProductCard from '../../common/VipProductCard';
import useSEO from '../../../hooks/useSEO';

// Toast component defined inside the same file for simplicity
const Toast: React.FC<{ message: string; show: boolean; }> = ({ message, show }) => {
  const animationClasses = show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none";
  return (
    <div className={`fixed bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 shadow-lg text-white font-semibold z-50 transition-all duration-300 bg-green-500 ${animationClasses}`}>
      {message}
    </div>
  );
};

const ReviewsSection: React.FC<{ productId: number, isVip?: boolean }> = ({ productId, isVip }) => {
    const { getReviewsByProductId, addReview, hasUserPurchasedProduct, hasUserReviewedProduct } = useData();
    const { currentUser } = useAuth();
    const reviews = getReviewsByProductId(productId);

    const [newRating, setNewRating] = useState(5);
    const [newComment, setNewComment] = useState('');
    const [error, setError] = useState('');

    const hasPurchased = currentUser ? hasUserPurchasedProduct(currentUser.id, productId) : false;
    const hasReviewed = currentUser ? hasUserReviewedProduct(currentUser.id, productId) : false;
    const canReview = currentUser && hasPurchased && !hasReviewed;

    const handleReviewSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!canReview) {
            setError("You are not eligible to review this product.");
            return;
        }
        if (!newComment.trim()) {
            setError("Please write a comment for your review.");
            return;
        }
        
        const reviewData: Omit<Review, 'id'> = {
            productId,
            userId: currentUser!.id,
            userName: currentUser!.name,
            rating: newRating,
            comment: newComment,
            date: new Date().toISOString(),
        };

        addReview(reviewData);
        setNewComment('');
        setNewRating(5);
        setError('');
    };
    
    const ReviewEligibilityMessage: React.FC = () => {
        if (!currentUser) {
            return (
                <div className="mb-6 p-4 border bg-gray-50 text-center">
                    <p className="text-gray-600">
                        <Link to="/login" className="text-yellow-500 font-semibold hover:underline">Log in</Link> to write a review.
                    </p>
                </div>
            );
        }

        if (hasReviewed) {
             return (
                <div className={`mb-6 p-4 border text-center ${isVip ? 'bg-yellow-50 border-yellow-200 text-yellow-800' : 'bg-blue-50 text-blue-700'}`}>
                    <p>
                        You've already reviewed this product. Thank you for your feedback!
                    </p>
                </div>
            );
        }

        if (!hasPurchased) {
             return (
                <div className={`mb-6 p-4 border text-center ${isVip ? 'bg-gray-50 border-gray-200 text-gray-600' : 'bg-gray-50 text-gray-600'}`}>
                    <p>
                        You must purchase this product to write a review.
                    </p>
                </div>
            );
        }

        return null;
    }


    return (
        <div className={`mt-6 p-4 shadow-sm ${isVip ? 'bg-white border border-yellow-100' : 'bg-white'}`}>
            <h2 className={`text-xl font-bold mb-4 ${isVip ? 'text-yellow-600' : 'text-gray-800'}`}>Ratings & Reviews</h2>
            
            {canReview ? (
                 <form onSubmit={handleReviewSubmit} className={`mb-6 p-4 border ${isVip ? 'bg-white border-yellow-200' : 'bg-gray-50'}`}>
                    <h3 className="font-semibold mb-2">Write a Review</h3>
                    {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
                    <div className="flex items-center mb-2">
                        <span className="mr-2">Your Rating:</span>
                        <div className="flex space-x-1 text-amber-400 text-xl">
                            {[1,2,3,4,5].map(star => (
                                <i key={star} className={`${newRating >= star ? 'fas' : 'far'} fa-star cursor-pointer`} onClick={() => setNewRating(star)}></i>
                            ))}
                        </div>
                    </div>
                    <textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Share your thoughts..." rows={3} className={`w-full p-2 border ${isVip ? 'bg-white border-yellow-300 text-black focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500' : ''}`}></textarea>
                    <button type="submit" className={`mt-2 px-4 py-2 font-semibold ${isVip ? 'bg-yellow-500 text-white hover:bg-yellow-600 shadow-md' : 'bg-gray-800 text-white hover:bg-black'}`}>Submit Review</button>
                </form>
            ) : (
                <ReviewEligibilityMessage />
            )}
           
            {/* Existing Reviews */}
            <div className="space-y-4">
                {reviews.length > 0 ? reviews.map(review => (
                    <div key={review.id} className={`pb-4 ${isVip ? 'border-b border-yellow-100' : 'border-b'}`}>
                        <div className="flex items-center mb-1">
                            <StarRating rating={review.rating} size="sm" />
                            <p className="font-semibold ml-3">{review.userName}</p>
                        </div>
                        <p className={isVip ? 'text-gray-700' : 'text-gray-600'}>{review.comment}</p>
                        <p className="text-xs text-gray-500 mt-1">{new Date(review.date).toLocaleDateString()}</p>
                    </div>
                )) : <p className={isVip ? 'text-gray-500' : 'text-gray-500'}>No reviews yet. Be the first to review this product!</p>}
            </div>
        </div>
    )
};

const ProductDetailPage: React.FC<{ isVip?: boolean }> = ({ isVip = false }) => {
    const { productId } = useParams<{ productId: string }>();
    const { getProductById, getProductsByCategoryId } = useData();
    const { addToCart } = useCart();
    const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
    const minQuantity = isVip ? 5 : 1;
    const [quantity, setQuantity] = useState(minQuantity);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [sizeError, setSizeError] = useState('');
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState<string>('');
    const [isDiscountActive, setIsDiscountActive] = useState(false);
    const navigate = useNavigate();

    const product = getProductById(Number(productId));

    useEffect(() => {
        if (product) {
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
        }
    }, [product]);

    useEffect(() => {
        // Reset state when navigating between product pages
        setQuantity(minQuantity);
        setSelectedSize(null);
        setSizeError('');
        setActiveImageIndex(0);
        window.scrollTo(0, 0);
    }, [productId, minQuantity]);
    
    useSEO(
        product ? `${product.name} | STAY RAW` : 'Product Details | STAY RAW',
        product ? `Buy ${product.name} at STAY RAW. ${product.description.substring(0, 150)}...` : 'Find product details, reviews, and pricing at STAY RAW.',
        product ? `STAY RAW, ${product.name}, buy online, product details, reviews, price` : 'STAY RAW, product details'
    );

    if (!product) {
        return <div className="p-4 text-center text-red-500">Product not found.</div>;
    }
    
    const productImages = product.images && product.images.length > 0 ? product.images : [product.image];
    
    const relatedProducts = getProductsByCategoryId(product.cat_id, isVip)
        .filter(p => p.id !== product.id)
        .slice(0, 4);

    const hasSizes = product.sizes && product.sizes.length > 0;

    const triggerToast = (message: string) => {
        setToastMessage(message);
        setShowToast(true);
        setTimeout(() => {
            setShowToast(false);
            setToastMessage('');
        }, 2500);
    };

    const handleAction = (action: 'cart' | 'buy') => {
        if (hasSizes && !selectedSize) {
            setSizeError('Please select a size.');
            return;
        }
        
        const success = addToCart(product, quantity, selectedSize || '');

        if (success) {
            triggerToast('Item added to cart!');
            if (action === 'buy') {
                // Use a small delay to allow user to see the toast before navigating
                setTimeout(() => navigate('/checkout'), 500);
            }
        }
    };
    
    const isWishlisted = isInWishlist(product.id);
    const handleWishlistToggle = () => {
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };
    
    const containerClass = isVip ? 'bg-white text-black' : 'bg-gray-100 text-gray-800';
    const cardClass = isVip ? 'bg-white border border-yellow-500 shadow-lg' : 'bg-white';

    return (
        <div className={`${containerClass} min-h-screen pb-24`}>
            <Toast message={toastMessage} show={showToast} />
            <div className="container mx-auto p-4 md:p-6 max-w-6xl">
                <div className={`${cardClass} p-6 md:p-8 shadow-sm`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        {/* Image Section */}
                        <div className="flex flex-col items-center">
                            <div className={`relative bg-gray-50 p-8 flex justify-center items-center h-[400px] w-full mb-4 ${isVip ? 'border border-yellow-100' : ''}`}>
                                <img src={productImages[activeImageIndex]} alt={product.name} className={`max-h-full max-w-full object-contain drop-shadow-xl transition-transform duration-500 hover:scale-105 ${product.stock === 0 ? 'opacity-50' : ''}`} />
                                {product.stock === 0 && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="bg-red-600 text-white font-bold text-xl px-6 py-3 shadow-lg">OUT OF STOCK</span>
                                    </div>
                                )}
                            </div>
                            
                            {/* Thumbnails */}
                            {productImages.length > 1 && (
                                <div className="flex gap-2 mb-6 overflow-x-auto w-full pb-2 justify-center">
                                    {productImages.map((img, index) => (
                                        <button 
                                            key={index}
                                            onClick={() => setActiveImageIndex(index)}
                                            className={`w-16 h-16 flex-shrink-0 border-2 rounded-md overflow-hidden transition-all ${activeImageIndex === index ? (isVip ? 'border-yellow-500 shadow-md' : 'border-amber-500 shadow-md') : 'border-transparent opacity-70 hover:opacity-100'}`}
                                        >
                                            <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="flex justify-center gap-4 w-full">
                                <button 
                                    onClick={() => handleAction('cart')}
                                    disabled={product.stock === 0}
                                    className={`flex-1 py-4 font-bold transition-all flex items-center justify-center text-lg shadow-lg hover:shadow-xl transform active:scale-95 rounded-none ${isVip ? 'bg-white text-yellow-600 border-2 border-yellow-500 hover:bg-yellow-50' : 'bg-white text-amber-600 border-2 border-amber-500 hover:bg-amber-50'} ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <i className="fas fa-shopping-bag mr-2"></i> Add to Bag
                                </button>
                                <button 
                                    onClick={() => handleAction('buy')}
                                    disabled={product.stock === 0}
                                    className={`flex-1 py-4 font-bold transition-all flex items-center justify-center text-lg shadow-lg hover:shadow-xl transform active:scale-95 rounded-none ${isVip ? 'bg-yellow-500 text-white hover:bg-yellow-600' : 'bg-amber-500 text-white hover:bg-amber-600'} ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    Buy Now
                                </button>
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="flex flex-col justify-center">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="flex items-center gap-4 mb-2">
                                        <h1 className={`text-3xl md:text-4xl font-black leading-tight ${isVip ? 'text-black' : 'text-gray-900'}`}>{product.name}</h1>
                                        {isVip && <span className="bg-yellow-400 text-black text-sm font-bold px-3 py-1 tracking-wider">VIP</span>}
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="flex text-yellow-400 text-sm">
                                            <StarRating rating={product.rating} />
                                        </div>
                                        <span className="text-sm text-gray-500 font-medium">({product.reviewCount} Reviews)</span>
                                    </div>
                                </div>
                                <button onClick={handleWishlistToggle} className={`w-12 h-12 flex items-center justify-center transition-colors rounded-none ${isWishlisted ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}>
                                    <i className={`${isWishlisted ? 'fas' : 'far'} fa-heart text-xl`}></i>
                                </button>
                            </div>
                            
                            <div className="mb-8">
                                {isDiscountActive && product.discountPrice && product.discountPrice > 0 ? (
                                    <div className="flex flex-col">
                                        <div className="flex items-baseline gap-3">
                                            <p className="text-4xl font-black text-gray-900">₹{product.discountPrice.toLocaleString('en-IN')}</p>
                                            <p className="text-xl text-gray-400 line-through font-medium">₹{product.price.toLocaleString('en-IN')}</p>
                                        </div>
                                        {timeLeft && (
                                            <div className="text-sm text-red-600 font-semibold mt-1 flex items-center gap-1">
                                                <i className="fas fa-clock"></i> Ends in: {timeLeft}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <p className="text-4xl font-black text-gray-900">₹{product.price.toLocaleString('en-IN')}</p>
                                )}
                                <p className={`text-sm font-bold mt-2 ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                                    {product.stock > 0 ? `In Stock` : 'Out of Stock'}
                                </p>
                            </div>
                            
                            {hasSizes && (
                                <div className="mb-8">
                                    <h3 className="font-bold text-gray-900 mb-3 text-lg">Select Size</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {product.sizes.map(size => (
                                            <button 
                                                key={size} 
                                                onClick={() => { setSelectedSize(size); setSizeError(''); }}
                                                className={`w-12 h-12 font-bold text-sm transition-all flex items-center justify-center rounded-none ${selectedSize === size ? (isVip ? 'bg-yellow-500 text-white shadow-lg scale-110' : 'bg-black text-white shadow-lg scale-110') : 'bg-white text-gray-900 border border-gray-200 hover:border-black'}`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                    {sizeError && <p className="text-red-500 text-sm mt-2 font-medium"><i className="fas fa-exclamation-circle mr-1"></i> {sizeError}</p>}
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="font-bold text-gray-900 mb-2 text-lg">Description</h3>
                                <p className="text-gray-600 leading-relaxed">{product.description}</p>
                            </div>
                            
                            <div className="mb-6">
                                <h3 className="font-bold text-gray-900 mb-3 text-lg">Quantity</h3>
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center bg-gray-100 px-4 py-2">
                                        <button onClick={() => setQuantity(q => Math.max(minQuantity, q - 1))} className="w-8 h-8 flex items-center justify-center text-lg font-bold text-gray-600 hover:text-black">-</button>
                                        <span className="mx-4 font-bold text-lg w-4 text-center">{quantity}</span>
                                        <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="w-8 h-8 flex items-center justify-center text-lg font-bold text-gray-600 hover:text-black">+</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <ReviewsSection productId={product.id} isVip={isVip} />

                 {relatedProducts.length > 0 && (
                    <div className="mt-12">
                        <h2 className="text-2xl font-bold mb-6 text-gray-900">You Might Also Like</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
                            {relatedProducts.map(relProduct => (
                                isVip ? <VipProductCard key={relProduct.id} product={relProduct} /> : <ProductCard key={relProduct.id} product={relProduct} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetailPage;