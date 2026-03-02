
import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import Chatbot from '../common/Chatbot';
import Fireworks from '../common/Fireworks';

const Header: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
    const { cartCount } = useCart();
    const { currentUser } = useAuth();
    const { wishlistCount } = useWishlist();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [showFireworks, setShowFireworks] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedSearch = searchTerm.trim();
        if (trimmedSearch) {
            navigate(`/search?q=${encodeURIComponent(trimmedSearch)}`);
            setSearchTerm('');
        }
    };
    
    const handleVipClick = () => {
        setShowFireworks(true);
    };
    
    const onFireworksComplete = () => {
        setShowFireworks(false);
        navigate('/vip-store');
    };

    return (
        <>
            {showFireworks && <Fireworks onComplete={onFireworksComplete} />}
            <style>{`
                .vip-button {
                    background: black;
                    border: 1px solid #c0a062;
                    color: #e6c683;
                    position: relative;
                    overflow: hidden;
                    transition: all 0.3s ease-in-out;
                }
                .vip-button .vip-text-gradient {
                    background: linear-gradient(45deg, #ffd700, #c0a062);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-fill-color: transparent;
                }
                .vip-button:hover {
                    box-shadow: 0 0 15px #ffd700, 0 0 25px #ffd700;
                    border-color: #ffd700;
                }
            `}</style>
            <header className="fixed top-0 left-0 right-0 bg-zinc-900 text-white h-16 flex items-center justify-between px-4 z-40 shadow-md">
                <div className="flex items-center space-x-4">
                    <button onClick={onMenuClick} className="text-white md:hidden">
                        <i className="fas fa-bars text-xl"></i>
                    </button>
                    <Link to="/" className="text-2xl font-extrabold tracking-wider">
                        STAY RAW
                    </Link>
                </div>
                
                <div className="hidden md:flex flex-grow max-w-2xl mx-4">
                    <form onSubmit={handleSearch} className="relative w-full">
                        <input 
                            type="text" 
                            placeholder="Search for products, brands and more" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full h-10 px-4 pr-12 text-black focus:outline-none"
                        />
                        <button type="submit" className="absolute right-0 top-0 h-10 w-12 flex items-center justify-center text-gray-800 hover:text-amber-400">
                            <i className="fas fa-search"></i>
                        </button>
                    </form>
                </div>

                <div className="flex items-center space-x-4 md:space-x-6">
                    {currentUser && currentUser.isVip && (
                        <button onClick={handleVipClick} className="vip-button px-4 py-1.5 text-sm font-bold hidden md:block vip-shimmer-effect">
                            <i className="fas fa-crown mr-2 text-yellow-400"></i>
                            <span className="vip-text-gradient">VIP</span>
                        </button>
                    )}
                    {currentUser ? (
                        <Link to="/profile" className="hidden md:flex flex-col items-center hover:text-gray-200">
                            <i className="fas fa-user-circle text-xl"></i>
                            <span className="text-xs">{currentUser.name.split(' ')[0]}</span>
                        </Link>
                    ) : (
                        <Link to="/login" className="bg-amber-400 text-gray-900 px-6 py-1.5 text-sm font-semibold hover:bg-amber-500">
                            Login
                        </Link>
                    )}
                    
                    {currentUser && (
                        <Link to="/wishlist" className="relative text-white hidden md:flex flex-col items-center hover:text-gray-200">
                            <i className="fas fa-heart text-xl"></i>
                            <span className="text-xs">Wishlist</span>
                            {wishlistCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>
                    )}
                
                    <Link to="/cart" className="relative text-white flex items-center space-x-1">
                        <i className="fas fa-shopping-cart text-xl"></i>
                        <span className="hidden md:inline">Cart</span>
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>
            </header>
        </>
    );
};


const BottomNav: React.FC = () => {
    const { currentUser } = useAuth();
    const { cartCount } = useCart();
    const { wishlistCount } = useWishlist();
    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_5px_-1px_rgba(0,0,0,0.1)] h-16 flex items-center justify-around z-40 md:hidden">
            <Link to="/" className="flex flex-col items-center text-gray-600 hover:text-amber-500">
                <i className="fas fa-home text-xl"></i>
                <span className="text-xs">Home</span>
            </Link>
            {currentUser?.isVip && (
                <Link to="/vip-store" className="flex flex-col items-center text-white hover:text-yellow-400 transform -translate-y-6">
                    <div className="bg-gradient-to-br from-yellow-400 to-amber-500 w-16 h-16 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                        <i className="fas fa-crown text-3xl"></i>
                    </div>
                    <span className="text-xs font-bold text-gray-800 mt-1">VIP</span>
                </Link>
            )}
            <Link to="/wishlist" className="relative flex flex-col items-center text-gray-600 hover:text-amber-500">
                <i className="fas fa-heart text-xl"></i>
                <span className="text-xs">Wishlist</span>
                {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] h-4 w-4 rounded-full flex items-center justify-center">
                        {wishlistCount}
                    </span>
                )}
            </Link>
            <Link to="/cart" className="relative flex flex-col items-center text-gray-600 hover:text-amber-500">
                <i className="fas fa-shopping-bag text-xl"></i>
                <span className="text-xs">Cart</span>
                {cartCount > 0 && (
                    <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] h-4 w-4 rounded-full flex items-center justify-center">
                        {cartCount}
                    </span>
                )}
            </Link>
            <Link to="/orders" className="flex flex-col items-center text-gray-600 hover:text-amber-500">
                <i className="fas fa-box text-xl"></i>
                <span className="text-xs">Orders</span>
            </Link>
            <Link to="/profile" className="flex flex-col items-center text-gray-600 hover:text-amber-500">
                <i className="fas fa-user text-xl"></i>
                <span className="text-xs">Profile</span>
            </Link>
        </nav>
    );
};

const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        onClose();
        navigate('/login');
    }

    return (
        <>
            <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
            <div className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-4">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Menu</h2>
                    <nav className="flex flex-col space-y-4">
                        <Link to="/" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-home w-6 mr-2"></i>Home</Link>
                        {currentUser?.isVip && (
                             <Link to="/vip-store" onClick={onClose} className="text-yellow-500 font-bold hover:text-yellow-600"><i className="fas fa-crown w-6 mr-2"></i>VIP Store</Link>
                        )}
                        <Link to="/profile" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-user-circle w-6 mr-2"></i>Profile</Link>
                        <Link to="/wishlist" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-heart w-6 mr-2"></i>My Wishlist</Link>
                        <Link to="/orders" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-receipt w-6 mr-2"></i>My Orders</Link>
                        <Link to="/contact" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-headset w-6 mr-2"></i>Contact Us</Link>
                        <Link to="/return-policy" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-undo-alt w-6 mr-2"></i>Return Policy</Link>
                        <Link to="/terms-and-conditions" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-file-contract w-6 mr-2"></i>Terms & Conditions</Link>
                        <Link to="/privacy-policy" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-shield-alt w-6 mr-2"></i>Privacy Policy</Link>
                        <Link to="/about-us" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-info-circle w-6 mr-2"></i>About Us</Link>
                        
                        {currentUser && currentUser.isAdmin && (
                            <Link to="/admin" onClick={onClose} className="text-amber-600 font-bold hover:text-amber-700"><i className="fas fa-tachometer-alt w-6 mr-2"></i>Admin Panel</Link>
                        )}

                        <hr />
                        {currentUser ? (
                            <button onClick={handleLogout} className="text-left text-red-500 hover:text-red-700"><i className="fas fa-sign-out-alt w-6 mr-2"></i>Logout</button>
                        ) : (
                            <Link to="/login" onClick={onClose} className="text-gray-700 hover:text-amber-500"><i className="fas fa-sign-in-alt w-6 mr-2"></i>Login</Link>
                        )}
                    </nav>
                </div>
            </div>
        </>
    );
};

const UserLayout: React.FC = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const navigate = useNavigate();

    const handleMobileSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const searchTerm = (formData.get('q') as string || '').trim();
        if (searchTerm) {
            navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
            e.currentTarget.reset();
        }
    };

    const handleScroll = () => {
        if (window.scrollY > 300) {
            setShowBackToTop(true);
        } else {
            setShowBackToTop(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <Header onMenuClick={() => setSidebarOpen(true)} />
            <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
            <main className="pt-16 pb-16 md:pb-0">
                <div className="md:hidden p-2 bg-white shadow-sm">
                     <form onSubmit={handleMobileSearch} className="relative w-full">
                        <input name="q" type="text" placeholder="Search for products..." className="w-full h-10 px-4 pr-12 bg-gray-100 text-black focus:outline-none"/>
                        <button type="submit" className="absolute right-0 top-0 h-10 w-12 flex items-center justify-center text-gray-500">
                            <i className="fas fa-search"></i>
                        </button>
                    </form>
                </div>
                <Outlet />
            </main>
            <BottomNav />
            <Chatbot />
            {showBackToTop && (
                <button 
                    onClick={scrollToTop} 
                    className="hidden md:flex fixed bottom-20 left-4 bg-amber-500 text-black w-12 h-12 rounded-full shadow-lg items-center justify-center text-2xl z-40 hover:bg-amber-600 transition-colors duration-300"
                    aria-label="Go to top"
                >
                    <i className="fas fa-arrow-up"></i>
                </button>
            )}
        </div>
    );
};

export default UserLayout;
