
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import Contexts
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { LoadingProvider, useLoading } from './context/LoadingContext';
import { LoadingModal } from './components/common/LoadingSpinner';

// Import Layouts
import UserLayout from './components/layouts/UserLayout';
import AdminLayout from './components/layouts/AdminLayout';
import VipLayout from './components/layouts/VipLayout';

// Import Common Components
import SplashScreen from './components/common/SplashScreen';
import ErrorBoundary from './components/common/ErrorBoundary';

// Import User Pages
import LoginPage from './components/pages/user/LoginPage';
import HomePage from './components/pages/user/HomePage';
import ProductListPage from './components/pages/user/ProductListPage';
import ProductDetailPage from './components/pages/user/ProductDetailPage';
import CartPage from './components/pages/user/CartPage';
import CheckoutPage from './components/pages/user/CheckoutPage';
import OrderPage from './components/pages/user/OrderPage';
import ProfilePage from './components/pages/user/ProfilePage';
import WishlistPage from './components/pages/user/WishlistPage';
import SearchResultsPage from './components/pages/user/SearchResultsPage';
import VipStorePage from './components/pages/user/VipStorePage';
import OrderConfirmationPage from './components/pages/user/OrderConfirmationPage';
import ContactUsPage from './components/pages/user/ContactUsPage';
import ReturnPolicyPage from './components/pages/user/ReturnPolicyPage';
import TermsAndConditionsPage from './components/pages/user/TermsAndConditionsPage';
import PrivacyPolicyPage from './components/pages/user/PrivacyPolicyPage';
import AboutUsPage from './components/pages/user/AboutUsPage';

// Import Admin Pages
import AdminLoginPage from './components/pages/admin/AdminLoginPage';
import AdminHomePage from './components/pages/admin/AdminHomePage';
import AdminDashboardPage from './components/pages/admin/AdminDashboardPage';
import AdminCategoriesPage from './components/pages/admin/AdminCategoriesPage';
import AdminProductsPage from './components/pages/admin/AdminProductsPage';
import AdminOrdersPage from './components/pages/admin/AdminOrdersPage';
import AdminOrderDetailPage from './components/pages/admin/AdminOrderDetailPage';
import AdminUsersPage from './components/pages/admin/AdminUsersPage';
import AdminSettingsPage from './components/pages/admin/AdminSettingsPage';
import AdminBannersPage from './components/pages/admin/AdminBannersPage';
import AdminCouponsPage from './components/pages/admin/AdminCouponsPage';
import AdminVipProductsPage from './components/pages/admin/AdminVipProductsPage';
import AdminVipOrdersPage from './components/pages/admin/AdminVipOrdersPage';
import AdminVipUsersPage from './components/pages/admin/AdminVipUsersPage';

import VipWelcomeBanner from './components/common/VipWelcomeBanner';

const AuthenticatedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { currentUser } = useAuth();
    return currentUser ? <>{children}</> : <Navigate to="/login" />;
};

const GuestRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { currentUser } = useAuth();
    return !currentUser ? <>{children}</> : <Navigate to="/" />;
};

const UserProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { currentUser } = useAuth();
    return currentUser ? <>{children}</> : <Navigate to="/login" />;
};

const AdminProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { currentUser } = useAuth();
    return currentUser && currentUser.isAdmin ? <>{children}</> : <Navigate to="/admin/login" />;
};

const VipProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { currentUser } = useAuth();
    // Redirect to home if not logged in or not a VIP member
    return currentUser && currentUser.isVip ? <>{children}</> : <Navigate to="/" />;
};

const AppContent: React.FC = () => {
    const { isLoading } = useLoading();
    useEffect(() => {
        // Disable right-click context menu
        const handleContextmenu = (e: MouseEvent) => e.preventDefault();
        document.addEventListener('contextmenu', handleContextmenu);

        // Disable text selection
        document.body.style.userSelect = 'none';

        return () => {
            document.removeEventListener('contextmenu', handleContextmenu);
            document.body.style.userSelect = 'auto';
        };
    }, []);

    return (
        <>
            {isLoading && <LoadingModal />}
            <VipWelcomeBanner />
            <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
                {/* User Routes */}
                <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
                <Route path="/" element={<AuthenticatedRoute><UserLayout /></AuthenticatedRoute>}>
                    <Route index element={<HomePage />} />
                    <Route path="category/:categoryId" element={<ProductListPage />} />
                    <Route path="product/:productId" element={<ProductDetailPage />} />
                    <Route path="search" element={<SearchResultsPage />} />
                    <Route path="cart" element={<UserProtectedRoute><CartPage /></UserProtectedRoute>} />
                    <Route path="checkout" element={<UserProtectedRoute><ErrorBoundary><CheckoutPage /></ErrorBoundary></UserProtectedRoute>} />
                    <Route path="orders" element={<UserProtectedRoute><OrderPage /></UserProtectedRoute>} />
                    <Route path="profile" element={<UserProtectedRoute><ProfilePage /></UserProtectedRoute>} />
                    <Route path="wishlist" element={<UserProtectedRoute><WishlistPage /></UserProtectedRoute>} />
                    <Route path="order-confirmation" element={<UserProtectedRoute><OrderConfirmationPage /></UserProtectedRoute>} />
                    <Route path="contact" element={<ContactUsPage />} />
                    <Route path="return-policy" element={<ReturnPolicyPage />} />
                    <Route path="terms-and-conditions" element={<TermsAndConditionsPage />} />
                    <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="about-us" element={<AboutUsPage />} />
                </Route>

                {/* VIP User Routes */}
                <Route path="/vip-store" element={<VipProtectedRoute><VipLayout /></VipProtectedRoute>}>
                    <Route index element={<VipStorePage />} />
                     <Route path="product/:productId" element={<ProductDetailPage isVip={true} />} />
                </Route>

                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route path="/admin" element={<AdminProtectedRoute><AdminLayout /></AdminProtectedRoute>}>
                    <Route index element={<AdminHomePage />} />
                    <Route path="dashboard" element={<AdminDashboardPage />} />
                    <Route path="categories" element={<AdminCategoriesPage />} />
                    <Route path="products" element={<ErrorBoundary><AdminProductsPage /></ErrorBoundary>} />
                    <Route path="orders" element={<AdminOrdersPage />} />
                    <Route path="orders/:orderId" element={<AdminOrderDetailPage />} />
                    <Route path="users" element={<AdminUsersPage />} />
                    <Route path="settings" element={<AdminSettingsPage />} />
                    <Route path="banners" element={<AdminBannersPage />} />
                    <Route path="coupons" element={<AdminCouponsPage />} />
                    <Route path="vip-products" element={<AdminVipProductsPage />} />
                    <Route path="vip-orders" element={<AdminVipOrdersPage />} />
                    <Route path="vip-users" element={<AdminVipUsersPage />} />
                </Route>

                {/* Fallback Route */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </HashRouter>
        </>
    );
};

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time for the splash screen
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); // 2.5 seconds

        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return <SplashScreen />;
    }
    
    return (
        <LoadingProvider>
            <AuthProvider>
                <DataProvider>
                    <WishlistProvider>
                        <CartProvider>
                            <AppContent />
                        </CartProvider>
                    </WishlistProvider>
                </DataProvider>
            </AuthProvider>
        </LoadingProvider>
    );
};

export default App;