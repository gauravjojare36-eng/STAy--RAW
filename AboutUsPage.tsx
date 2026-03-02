import React from 'react';
import useSEO from '../../../hooks/useSEO';

const AboutUsPage: React.FC = () => {
    useSEO(
        'About Us | STAY RAW',
        'Learn more about the mission, vision, and team behind STAY RAW.',
        'STAY RAW, about us, company, mission, team'
    );

    return (
        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-md max-w-4xl mx-auto my-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 border-b pb-4">About STAY RAW</h1>
            <div className="prose max-w-none">
                <p>STAY RAW was born from a passion for fitness and a desire for high-quality, authentic athletic gear. We believe in pushing limits, staying true to your goals, and embracing the raw power within you.</p>

                <h2 className="text-xl font-semibold mt-6">Our Mission</h2>
                <p>Our mission is to empower athletes of all levels with premium gear that enhances performance and inspires confidence. We are committed to quality, innovation, and the relentless pursuit of excellence.</p>

                <h2 className="text-xl font-semibold mt-6">Our Vision</h2>
                <p>We envision a world where everyone has the tools and motivation to achieve their peak physical potential. STAY RAW aims to be more than just a brand; we want to be a partner in your fitness journey.</p>

                <h2 className="text-xl font-semibold mt-6">The Team</h2>
                <p>We are a dedicated team of fitness enthusiasts, designers, and innovators who live and breathe the STAY RAW philosophy. We are committed to bringing you the best products and a seamless shopping experience.</p>
            </div>
        </div>
    );
};

export default AboutUsPage;
