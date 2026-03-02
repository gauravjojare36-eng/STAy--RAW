import React, { useState } from 'react';
import useSEO from '../../../hooks/useSEO';

const ContactUsPage: React.FC = () => {
    useSEO(
        'Contact Us | STAY RAW',
        'Get in touch with the STAY RAW team. Find our contact details or send us a message through our contact form.',
        'STAY RAW, contact us, support, get in touch'
    );

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        // Format the message for WhatsApp
        const phoneNumber = "919595344699"; // Added 91 for India country code
        const text = `*New Contact Form Submission*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Message:* ${formData.message}`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
        
        setIsSubmitted(true);
    };

    return (
        <div className="bg-gray-100 min-h-screen p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-center mb-8">Contact Us</h1>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Contact Information */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
                        <p className="text-gray-600 mb-6">Have any questions or feedback? We'd love to hear from you. Reach out to us through any of the following channels.</p>
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <i className="fas fa-map-marker-alt text-amber-500 w-6 text-center"></i>
                                <span className="ml-3 text-gray-700">Mantri galli,subhash road beed.431122</span>
                            </div>
                            <div className="flex items-center">
                                <i className="fas fa-phone-alt text-amber-500 w-6 text-center"></i>
                                <span className="ml-3 text-gray-700">9595344699</span>
                            </div>
                            <div className="flex items-center">
                                <i className="fas fa-envelope text-amber-500 w-6 text-center"></i>
                                <span className="ml-3 text-gray-700">gauravjojare36@gmail.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        {isSubmitted ? (
                            <div className="text-center py-10">
                                <i className="fab fa-whatsapp text-5xl text-green-500 mb-4"></i>
                                <h3 className="text-xl font-semibold">Opening WhatsApp...</h3>
                                <p className="text-gray-600 mt-2">Please send the pre-filled message in WhatsApp to complete your inquiry.</p>
                                <button 
                                    onClick={() => {
                                        setIsSubmitted(false);
                                        setFormData({ name: '', email: '', message: '' });
                                    }} 
                                    className="mt-6 text-amber-600 font-semibold hover:underline"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <h2 className="text-xl font-semibold mb-4">Send a Message</h2>
                                <div className="space-y-4">
                                    <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                    <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
                                    <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required rows={5} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"></textarea>
                                </div>
                                <button type="submit" className="w-full mt-6 bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-black transition-colors">
                                    Submit
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUsPage;
