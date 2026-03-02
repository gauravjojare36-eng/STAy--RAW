import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const VipWelcomeBanner: React.FC = () => {
    const { currentUser } = useAuth();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (currentUser && currentUser.isVip && !currentUser.isAdmin) {
            const hasSeen = localStorage.getItem(`vip_welcome_shown_${currentUser.id}`);
            if (!hasSeen) {
                setIsVisible(true);
                localStorage.setItem(`vip_welcome_shown_${currentUser.id}`, 'true');
                
                // Auto-hide after 10 seconds
                const timer = setTimeout(() => {
                    setIsVisible(false);
                }, 10000);
                
                return () => clearTimeout(timer);
            }
        }
    }, [currentUser]);

    if (!isVisible) return null;

    return (
        <div className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 text-black shadow-lg transform transition-transform duration-500 translate-y-0">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="bg-black text-yellow-400 rounded-full p-2 flex items-center justify-center">
                        <i className="fas fa-crown text-xl"></i>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Welcome to STAY RAW VIP! 🎉</h3>
                        <p className="text-sm font-medium opacity-90">Congratulations {currentUser?.name}! You now have exclusive access to our premium collections.</p>
                    </div>
                </div>
                <button 
                    onClick={() => setIsVisible(false)}
                    className="text-black hover:bg-black hover:bg-opacity-10 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
                >
                    <i className="fas fa-times"></i>
                </button>
            </div>
        </div>
    );
};

export default VipWelcomeBanner;
