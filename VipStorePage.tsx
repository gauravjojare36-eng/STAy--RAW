
import React, { useState, useEffect } from 'react';
import { useData } from '../../../context/DataContext';
import ProductCard from '../../common/ProductCard';
import useSEO from '../../../hooks/useSEO';

const VipStorePage: React.FC = () => {
    useSEO(
        'VIP Store | STAY RAW',
        'Exclusive access to premium, limited-edition products for STAY RAW VIP members.',
        'STAY RAW, VIP store, exclusive products, luxury, premium'
    );
    const { vipProducts, banners } = useData();
    const [isEntering, setIsEntering] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsEntering(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    const vipBanners = banners.filter(banner => banner.isVip);

    return (
        <div className={`p-4 ${isEntering ? 'animate-vip-entrance' : 'animate-vip-glow'}`}>
            <div className="bg-white p-2 shadow-sm mb-4 rounded-none vip-shimmer-effect">
                <h1 className="text-xl font-bold">VIP Store <span className="text-sm font-normal text-gray-500">({vipProducts.length} products)</span></h1>
            </div>

            {vipBanners.length > 0 && (
                <div className="mb-8">
                    {vipBanners.map(banner => (
                        <a href={banner.link || '#'} key={banner.id} className="block mb-6 group vip-shimmer-effect">
                            <img src={banner.image} alt={banner.title} className="w-full rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105" />
                        </a>
                    ))}
                </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {vipProducts.map(product => (
                    <div key={product.id} className="vip-shimmer-effect">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VipStorePage;
