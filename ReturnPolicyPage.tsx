import React from 'react';
import useSEO from '../../../hooks/useSEO';

const ReturnPolicyPage: React.FC = () => {
    useSEO(
        'Return Policy | STAY RAW',
        'Understand our 2-day return policy. Learn how to initiate a return and the conditions for a successful return process.',
        'STAY RAW, return policy, 2-day return, returns, refunds'
    );

    return (
        <div className="bg-gray-100 min-h-screen p-4 md:p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 md:p-10">
                <h1 className="text-3xl font-bold text-gray-800 mb-4 border-b pb-2">Return Policy</h1>
                
                <div className="space-y-6 text-gray-700">
                    <section>
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">2-Day Return Window</h2>
                        <p>We want you to be completely satisfied with your purchase. We offer a 2-day return policy, which means you have 2 calendar days after receiving your item to request a return. To be eligible for a return, the item must be in the same condition that you received it: unworn, unused, with all original tags attached, and in its original packaging.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">How to Initiate a Return</h2>
                        <p>To start a return, please follow these steps:</p>
                        <ol className="list-decimal list-inside mt-2 space-y-1 pl-4">
                            <li>Go to the "My Orders" section of your account.</li>
                            <li>Find the order containing the item you wish to return.</li>
                            <li>If the item is within the 2-day delivery window, a "Request Return" button will be visible.</li>
                            <li>Click the button and fill out the form with the reason for your return.</li>
                            <li>Our team will review your request and get in touch with you within 24 hours with the next steps.</li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">Refunds</h2>
                        <p>Once we receive and inspect your return, we will notify you of the approval or rejection of your refund. If approved, you’ll be automatically refunded on your original payment method. Please remember it can take some time for your bank or credit card company to process and post the refund.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">Exceptions / Non-Returnable Items</h2>
                        <p>Certain types of items cannot be returned, like perishable goods, custom products (such as special orders or personalized items), and personal care goods. Please get in touch if you have questions or concerns about your specific item.</p>
                        <p className="mt-2">Unfortunately, we cannot accept returns on sale items or gift cards.</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ReturnPolicyPage;
