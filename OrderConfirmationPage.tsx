import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Order } from '../../../types';
import { useData } from '../../../context/DataContext';

const OrderConfirmationPage: React.FC = () => {
    const location = useLocation();
    const { getProductById } = useData();
    const orderState = location.state?.order as Order;

    if (!orderState) {
        return (
            <div className="text-center p-10">
                <h1 className="text-2xl font-bold mb-4">No Order Details Found</h1>
                <p className="mb-4">We couldn't find the details for your order. Please check your email for the confirmation.</p>
                <Link to="/" className="bg-amber-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-amber-600 transition-colors">
                    Return to Home
                </Link>
            </div>
        );
    }

    const order = {
        ...orderState,
        items: orderState.items.map(item => ({
            ...item,
            productDetails: getProductById(item.product_id)
        }))
    };

    return (
        <div className="bg-slate-100 min-h-screen font-sans">
            <div className="container mx-auto px-4 py-8 md:py-12">
                <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-green-500 to-teal-500 p-8 text-center text-white">
                        <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                            <i className="fas fa-check-circle text-6xl"></i>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight">Order Confirmed!</h1>
                        <p className="mt-2 opacity-90">Thank you, {order.userName}! Your order is being processed.</p>
                    </div>

                    <div className="p-6 md:p-8">
                        <div className="border-b border-gray-200 pb-6 mb-6">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Order Details</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-gray-600">Order ID:</span>
                                    <span className="font-mono text-gray-900 bg-gray-100 px-2 py-1 rounded">{order.id}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-gray-600">Order Date:</span>
                                    <span className="text-gray-800">{new Date(order.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                </div>
                                <div className="flex justify-between col-span-full">
                                    <span className="font-semibold text-gray-600">Shipping to:</span>
                                    <span className="text-gray-800 text-right">{order.address}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Items Ordered</h3>
                            <div className="space-y-4">
                                {order.items.map(item => (
                                    <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                                        <img src={item.productDetails?.image} alt={item.productDetails?.name} className="w-16 h-16 rounded-md object-cover"/>
                                        <div className="flex-grow">
                                            <p className="font-semibold text-gray-800">{item.productDetails?.name}</p>
                                            <p className="text-sm text-gray-500">Qty: {item.quantity} {item.size && `| Size: ${item.size}`}</p>
                                        </div>
                                        <p className="font-semibold text-gray-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-4 mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Payment Summary</h3>
                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>₹{order.subtotal.toLocaleString('en-IN')}</span>
                                </div>
                                {order.discount_amount && order.discount_amount > 0 && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Discount ({order.discount_code})</span>
                                        <span>- ₹{order.discount_amount.toLocaleString('en-IN')}</span>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <span>GST (5%)</span>
                                    <span>+ ₹{order.gst_amount.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Delivery Charges</span>
                                    <span>+ ₹{order.delivery_charge.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold text-gray-900 text-lg">
                                    <span>Grand Total</span>
                                    <span>₹{order.total_amount.toLocaleString('en-IN')}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                            <h4 className="font-bold text-blue-800"><i className="fas fa-shipping-fast mr-2"></i>What's Next?</h4>
                            <p className="text-sm text-blue-700 mt-1">We've sent a confirmation to your email. You'll receive another email once your order has been shipped. You can track your order status from the 'My Orders' page.</p>
                        </div>

                        <div className="mt-8 border-t border-gray-200 pt-6 text-center">
                            <h4 className="font-semibold text-gray-800 mb-2">Need Help?</h4>
                            <p className="text-sm text-gray-600">
                                Contact our customer support team for any questions.
                            </p>
                            <div className="mt-3 flex justify-center items-center gap-6 text-sm">
                                <a href="mailto:gauravjojare36@gmail.com" className="text-blue-600 hover:underline flex items-center">
                                    <i className="fas fa-envelope mr-2"></i> gauravjojare36@gmail.com
                                </a>
                                <a href="tel:+919595344699" className="text-blue-600 hover:underline flex items-center">
                                    <i className="fas fa-phone mr-2"></i> +91-9595344699
                                </a>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/user/orders" className="w-full sm:w-auto text-center px-6 py-3 rounded-lg font-semibold text-amber-600 bg-amber-100 hover:bg-amber-200 transition-colors">View My Orders</Link>
                            <Link to="/" className="w-full sm:w-auto text-center bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-900 transition-colors shadow-md">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmationPage;
