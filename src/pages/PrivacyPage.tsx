
import React from 'react';
import CustomerLayout from '@/components/CustomerLayout';

const PrivacyPage = () => {
  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-playfair text-4xl md:text-5xl text-center text-riza-brown mb-12">
            Privacy Policy
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <p>
              At RizaStore, we value your privacy and are committed to protecting your personal information.
              This Privacy Policy explains how we collect, use, and safeguard your information when you use our website.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">1. Information We Collect</h2>
            <p>We collect several types of information from and about users of our website, including:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Personal identifiers (such as name, email address, shipping address, billing address)</li>
              <li>Payment information (credit card details, billing information)</li>
              <li>Purchase history and preferences</li>
              <li>Device and usage information (IP address, browser type, access times)</li>
              <li>Communication preferences and feedback</li>
            </ul>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">2. How We Collect Information</h2>
            <p>We collect information through:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Direct interactions (account creation, purchases, newsletters)</li>
              <li>Automated technologies (cookies, web beacons)</li>
              <li>Third parties (payment processors, analytics providers)</li>
            </ul>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">3. How We Use Your Information</h2>
            <p>We use your personal information to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Provide customer service and support</li>
              <li>Send transactional emails and order confirmations</li>
              <li>Personalize your shopping experience</li>
              <li>Improve our website and product offerings</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Comply with legal obligations</li>
            </ul>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">4. Information Sharing</h2>
            <p>We may share your personal information with:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Service providers (payment processors, shipping companies)</li>
              <li>Marketing partners (with your consent)</li>
              <li>Legal authorities (when required by law)</li>
            </ul>
            <p>
              We do not sell or rent your personal information to third parties for their marketing purposes 
              without your explicit consent.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">5. Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information from unauthorized
              access, alteration, disclosure, or destruction. However, no method of transmission over the
              Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">6. Cookies</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our website and store 
              certain information. You can instruct your browser to refuse all cookies or to indicate when 
              a cookie is being sent. However, if you do not accept cookies, you may not be able to use 
              some portions of our website.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">7. Your Privacy Rights</h2>
            <p>Depending on your location, you may have the following rights:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access to your personal information</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion of your personal information</li>
              <li>Restriction or objection to processing</li>
              <li>Data portability</li>
              <li>Withdrawal of consent</li>
            </ul>
            <p>
              To exercise these rights, please contact us using the details provided in the "Contact Us" section.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">8. Children's Privacy</h2>
            <p>
              Our website is not intended for children under 13 years of age. We do not knowingly collect 
              personal information from children under 13. If you are a parent or guardian and believe that 
              your child has provided us with personal information, please contact us.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">9. Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting 
              the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">10. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              Email: privacy@rizastore.com
              <br />
              Address: 123 Eco Street, Sustainable City, SC 12345
            </p>
            
            <p className="mt-8">
              Last updated: April 25, 2025
            </p>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default PrivacyPage;
