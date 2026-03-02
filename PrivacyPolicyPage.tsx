import React from 'react';
import useSEO from '../../../hooks/useSEO';

const PrivacyPolicyPage: React.FC = () => {
    useSEO(
        'Privacy Policy | STAY RAW',
        'Read our privacy policy to understand how we collect, use, and protect your data.',
        'STAY RAW, privacy policy, data protection, legal'
    );

    return (
        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-md max-w-4xl mx-auto my-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Privacy Policy</h1>
            <div className="prose max-w-none">
                <p>Your privacy is important to us. It is STAY RAW's policy to respect your privacy regarding any information we may collect from you across our website.</p>

                <h2 className="text-xl font-semibold mt-6">1. Information We Collect</h2>
                <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.</p>

                <h2 className="text-xl font-semibold mt-6">2. How We Use Your Information</h2>
                <p>We use the information we collect in various ways, including to:</p>
                <ul>
                    <li>Provide, operate, and maintain our website</li>
                    <li>Improve, personalize, and expand our website</li>
                    <li>Understand and analyze how you use our website</li>
                    <li>Develop new products, services, features, and functionality</li>
                    <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes</li>
                    <li>Send you emails</li>
                    <li>Find and prevent fraud</li>
                </ul>

                <h2 className="text-xl font-semibold mt-6">3. Log Files</h2>
                <p>STAY RAW follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.</p>

                <h2 className="text-xl font-semibold mt-6">4. Cookies and Web Beacons</h2>
                <p>Like any other website, STAY RAW uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.</p>

                <h2 className="text-xl font-semibold mt-6">5. Security</h2>
                <p>The security of your personal information is important to us, but remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.</p>

                <h2 className="text-xl font-semibold mt-6">6. Links to Other Sites</h2>
                <p>Our Service may contain links to other sites that are not operated by us. If you click a third party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit.</p>

                <h2 className="text-xl font-semibold mt-6">7. Changes to This Privacy Policy</h2>
                <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.</p>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
