import React from 'react';
import useSEO from '../../../hooks/useSEO';

const TermsAndConditionsPage: React.FC = () => {
    useSEO(
        'Terms and Conditions | STAY RAW',
        'Read the terms and conditions for using the STAY RAW e-commerce platform.',
        'STAY RAW, terms and conditions, legal, policy'
    );

    return (
        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-md max-w-4xl mx-auto my-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Terms and Conditions</h1>
            <div className="prose max-w-none">
                <p>Welcome to STAY RAW. These terms and conditions outline the rules and regulations for the use of our website and services.</p>

                <h2 className="text-xl font-semibold mt-6">1. Introduction</h2>
                <p>By accessing this website, we assume you accept these terms and conditions. Do not continue to use STAY RAW if you do not agree to all of the terms and conditions stated on this page.</p>

                <h2 className="text-xl font-semibold mt-6">2. Intellectual Property Rights</h2>
                <p>Other than the content you own, under these Terms, STAY RAW and/or its licensors own all the intellectual property rights and materials contained in this Website.</p>

                <h2 className="text-xl font-semibold mt-6">3. Restrictions</h2>
                <p>You are specifically restricted from all of the following:</p>
                <ul>
                    <li>Publishing any Website material in any other media.</li>
                    <li>Selling, sublicensing and/or otherwise commercializing any Website material.</li>
                    <li>Publicly performing and/or showing any Website material.</li>
                    <li>Using this Website in any way that is or may be damaging to this Website.</li>
                </ul>

                <h2 className="text-xl font-semibold mt-6">4. Your Content</h2>
                <p>In these Website Standard Terms and Conditions, “Your Content” shall mean any audio, video text, images or other material you choose to display on this Website. By displaying Your Content, you grant STAY RAW a non-exclusive, worldwide irrevocable, sub-licensable license to use, reproduce, adapt, publish, translate and distribute it in any and all media.</p>

                <h2 className="text-xl font-semibold mt-6">5. No warranties</h2>
                <p>This Website is provided “as is,” with all faults, and STAY RAW express no representations or warranties, of any kind related to this Website or the materials contained on this Website.</p>

                <h2 className="text-xl font-semibold mt-6">6. Limitation of liability</h2>
                <p>In no event shall STAY RAW, nor any of its officers, directors and employees, shall be held liable for anything arising out of or in any way connected with your use of this Website whether such liability is under contract.</p>

                <h2 className="text-xl font-semibold mt-6">7. Governing Law & Jurisdiction</h2>
                <p>These Terms will be governed by and interpreted in accordance with the laws of the State of [Your State], and you submit to the non-exclusive jurisdiction of the state and federal courts located in [Your Country] for the resolution of any disputes.</p>
            </div>
        </div>
    );
};

export default TermsAndConditionsPage;
