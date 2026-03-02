
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../../../context/DataContext';
import { Product } from '../../../types';
import ProductCard from '../../common/ProductCard';
import QuickViewModal from '../../common/QuickViewModal';
import useSEO from '../../../hooks/useSEO';
import { useAuth } from '../../../context/AuthContext';
import Fireworks from '../../common/Fireworks';

const HeroCarousel: React.FC = () => {
    const { banners } = useData();
    const [current, setCurrent] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        if (banners.length === 0) return;
        const timer = setTimeout(() => {
            setCurrent(current === banners.length - 1 ? 0 : current + 1);
        }, 4000);
        return () => clearTimeout(timer);
    }, [current, banners.length]);

    const handleBannerClick = (link?: string) => {
        if (link) {
            navigate(link);
        }
    };

    if (banners.length === 0) {
        return null;
    }

    return (
        <div className="relative w-full overflow-hidden shadow-lg">
            <div className="flex transition-transform ease-out duration-500" style={{ transform: `translateX(-${current * 100}%)` }}>
                {banners.map((banner) => (
                    <div key={banner.id} className="w-full flex-shrink-0" onClick={() => handleBannerClick(banner.link)} style={{ cursor: banner.link ? 'pointer' : 'default' }}>
                         <img src={banner.image} alt={banner.title} className="w-full flex-shrink-0" />
                    </div>
                ))}
            </div>
             <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2">
                {banners.map((_, i) => (
                    <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 transition-colors rounded-none ${current === i ? 'bg-white' : 'bg-white/50'}`}></button>
                ))}
            </div>
        </div>
    );
};

const ProductRow: React.FC<{ title: string; products: Product[]; onQuickView: (product: Product) => void; }> = ({ title, products, onQuickView }) => {
    if (products.length === 0) return null;
    return (
        <section className="bg-white p-4 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-3">{title}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
                 {products.map(product => (
                    <ProductCard key={product.id} product={product} onQuickView={() => onQuickView(product)} />
                ))}
            </div>
        </section>
    );
};

const HomePage: React.FC = () => {
    useSEO(
        'STAY RAW - Unleash Your Potential',
        'Shop the latest apparel and accessories from STAY RAW. High-quality gear for your active lifestyle. Unleash your potential.',
        'STAY RAW, e-commerce, apparel, accessories, gym wear, activewear, fashion'
    );
    const { categories, products } = useData();
    const navigate = useNavigate();
    const [showFireworks, setShowFireworks] = useState(false);
    const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

    const onFireworksComplete = () => {
        setShowFireworks(false);
        navigate('/vip-store');
    };
    
    const hasContent = categories.length > 0 || products.length > 0;

    if (!hasContent) {
        return (
            <div className="p-4 text-center">
                <div className="bg-white p-10 shadow-sm mt-4">
                    <i className="fas fa-store-alt-slash text-6xl text-gray-300 mb-4"></i>
                    <h2 className="text-2xl font-bold text-gray-800">Our Store is Getting Ready!</h2>
                    <p className="text-gray-500 mt-2">We're busy stocking up our shelves. New products and categories are coming soon. Stay tuned!</p>
                </div>
            </div>
        );
    }

    const bestSellers = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8);
    const topTshirts = products.filter(p => p.name.toLowerCase().includes('shirt') || p.name.toLowerCase().includes('t-shirt')).slice(0, 8);
    const bestOfFashion = products.filter(p => categories.find(c => c.id === p.cat_id)?.name.toLowerCase() === 'fashion').slice(0, 8);
    const homeAndKitchen = products.filter(p => categories.find(c => c.id === p.cat_id)?.name.toLowerCase() === 'home & kitchen').slice(0, 8);

    return (
        <div className="p-2 md:p-4 space-y-4">
            {showFireworks && <Fireworks onComplete={onFireworksComplete} />}
             

             <section>
                <div className="flex gap-6 bg-white py-4 px-4 shadow-sm overflow-x-auto hide-scrollbar">
                    {categories.map(category => (
                        <Link to={`/category/${category.id}`} key={category.id} className="flex-shrink-0 flex flex-col items-center space-y-2 w-20 group">
                            <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-50 border-2 border-transparent group-hover:border-amber-400 transition-all duration-300 shadow-sm group-hover:shadow-md flex items-center justify-center p-1">
                                <img src={category.image} alt={category.name} className="w-full h-full object-cover rounded-full transform group-hover:scale-110 transition-transform duration-500"/>
                            </div>
                            <span className="text-[11px] text-gray-800 font-semibold text-center group-hover:text-amber-500 transition-colors">{category.name}</span>
                        </Link>
                    ))}
                </div>
            </section>
            
            <HeroCarousel />
            
            <ProductRow title="Best Sellers" products={bestSellers} onQuickView={setQuickViewProduct} />
            <ProductRow title="Top T-Shirts" products={topTshirts} onQuickView={setQuickViewProduct} />
            <ProductRow title="Best of Fashion" products={bestOfFashion} onQuickView={setQuickViewProduct} />
            <ProductRow title="Home & Kitchen Essentials" products={homeAndKitchen} onQuickView={setQuickViewProduct} />

            <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
        </div>
    );
};

export default HomePage;
