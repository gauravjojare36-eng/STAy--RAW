import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CartItem, Product } from '../types';
import { useData } from './DataContext';

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: Product, quantity: number, size: string) => boolean;
    updateQuantity: (cartItemId: string, quantity: number) => void;
    removeFromCart: (cartItemId: string) => void;
    clearCart: () => void;
    subtotal: number;
    gstAmount: number;
    deliveryCharge: number;
    grandTotal: number;
    cartCount: number;
    applyDiscountCode: (code: string) => boolean;
    removeDiscount: () => void;
    discountAmount: number;
    appliedCode: string | null;
    discountError: string | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { coupons } = useData();
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        try {
            const item = window.localStorage.getItem('cartItems');
            return item ? JSON.parse(item) : [];
        } catch (error) {
            console.error(error);
            return [];
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem('cartItems', JSON.stringify(cartItems));
        } catch (error) {
            console.error(error);
        }
    }, [cartItems]);

    const [appliedCode, setAppliedCode] = useState<string | null>(null);
    const [discountAmount, setDiscountAmount] = useState(0);
    const [discountError, setDiscountError] = useState<string | null>(null);

    const { subtotal, gstAmount, deliveryCharge, grandTotal } = React.useMemo(() => {
        const sub = cartItems.reduce((total, item) => {
            let price = item.product.price;
            if (item.product.discountPrice) {
                if (item.product.discountEndTime) {
                    const now = new Date().getTime();
                    const endTime = new Date(item.product.discountEndTime).getTime();
                    if (now < endTime) {
                        price = item.product.discountPrice;
                    }
                } else {
                    price = item.product.discountPrice;
                }
            }
            return total + price * item.quantity;
        }, 0);

        const gst = sub * 0.05;
        const delivery = sub > 0 ? 50 : 0;
        const total = sub + gst + delivery - discountAmount;

        return { subtotal: sub, gstAmount: gst, deliveryCharge: delivery, grandTotal: total };
    }, [cartItems, discountAmount]);

    

    const applyDiscountCode = (code: string): boolean => {
        const upperCaseCode = code.toUpperCase();
        setDiscountError(null);
        
        const validCoupon = coupons.find(c => c.code.toUpperCase() === upperCaseCode && c.isActive);

        if (validCoupon) {
            let calculatedDiscount = 0;
            if (validCoupon.type === 'percentage') {
                calculatedDiscount = subtotal * (validCoupon.value / 100);
            } else {
                calculatedDiscount = validCoupon.value;
            }
            
            calculatedDiscount = Math.min(calculatedDiscount, subtotal);

            setDiscountAmount(calculatedDiscount);
            setAppliedCode(upperCaseCode);
            return true;
        } else {
            setDiscountError('Invalid or expired discount code.');
            setDiscountAmount(0);
            setAppliedCode(null);
            return false;
        }
    };

    const removeDiscount = () => {
        setAppliedCode(null);
        setDiscountAmount(0);
        setDiscountError(null);
    };

    const addToCart = (product: Product, quantity: number, size: string): boolean => {
        // Enforce separation between VIP and regular carts
        if (cartItems.length > 0) {
            const isCartVip = !!cartItems[0].product.isVip;
            const isProductVip = !!product.isVip;

            if (isCartVip !== isProductVip) {
                alert("You cannot mix VIP and regular items in your cart. Please clear your cart or complete your current purchase before adding items from another store.");
                return false;
            }
        }

        const validQuantity = (typeof quantity !== 'number' || isNaN(quantity) || quantity < 1) ? 1 : quantity;
        const cartItemId = `${product.id}-${size}`;
        
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === cartItemId);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === cartItemId
                        ? { ...item, quantity: item.quantity + validQuantity }
                        : item
                );
            }
            return [...prevItems, { id: cartItemId, product, quantity: validQuantity, size }];
        });
        return true;
    };

    const updateQuantity = (cartItemId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(cartItemId);
        } else {
            const validQuantity = (typeof quantity !== 'number' || isNaN(quantity)) ? 1 : quantity;
            setCartItems(prevItems =>
                prevItems.map(item =>
                    item.id === cartItemId ? { ...item, quantity: validQuantity } : item
                )
            );
        }
    };

    const removeFromCart = (cartItemId: string) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== cartItemId));
    };

    const clearCart = () => {
        setCartItems([]);
        removeDiscount();
    };

    
    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider value={{ 
            cartItems, 
            addToCart, 
            updateQuantity, 
            removeFromCart, 
            clearCart, 
            subtotal,
            gstAmount,
            deliveryCharge,
            grandTotal,
            cartCount,
            applyDiscountCode,
            removeDiscount,
            discountAmount,
            appliedCode,
            discountError
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};