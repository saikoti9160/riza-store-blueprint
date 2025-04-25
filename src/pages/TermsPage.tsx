
import React from 'react';
import CustomerLayout from '@/components/CustomerLayout';

const TermsPage = () => {
  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-playfair text-4xl md:text-5xl text-center text-riza-brown mb-12">
            Terms and Conditions
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <p>
              Welcome to RizaStore. Please read these terms and conditions carefully before using our website.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement. 
              In addition, when using this website's particular services, you shall be subject to any posted guidelines or rules 
              applicable to such services. All such guidelines or rules are hereby incorporated by reference into these Terms and Conditions.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">2. Products and Services</h2>
            <p>
              RizaStore provides eco-friendly products made from sustainable materials. We reserve the right to modify, suspend, 
              or discontinue any aspect of our products or services at any time without notice.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">3. Order Acceptance</h2>
            <p>
              Your receipt of an electronic or other form of order confirmation does not signify our acceptance of your order, 
              nor does it constitute confirmation of our offer to sell. RizaStore reserves the right at any time after receipt 
              of your order to accept or decline your order for any reason or to limit the quantity of any product that you ordered.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">4. Product Information</h2>
            <p>
              We attempt to be as accurate as possible in the description of products on our website. However, we do not warrant that 
              product descriptions or other content is accurate, complete, reliable, current, or error-free.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">5. Pricing</h2>
            <p>
              All prices are subject to change without notice. The price charged for a product or service will be the price in effect 
              at the time the order is placed and will be set out in your order confirmation email.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">6. Payment Terms</h2>
            <p>
              We accept various payment methods as indicated on our website. By providing a payment method, you represent that you are 
              authorized to use the designated payment method and that any payment information you provide is true and accurate.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">7. Shipping and Delivery</h2>
            <p>
              Shipping and delivery dates are estimates only and cannot be guaranteed. We are not liable for any delays in shipments.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">8. Returns and Refunds</h2>
            <p>
              Our return and refund policies are outlined in our Refund Policy page. Please refer to that page for more information.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">9. Intellectual Property</h2>
            <p>
              All content included on this website, such as text, graphics, logos, images, as well as the compilation thereof, 
              and any software used on the website, is the property of RizaStore or its suppliers and protected by copyright and 
              intellectual property laws.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">10. Limitation of Liability</h2>
            <p>
              In no event shall RizaStore be liable for any special, indirect, or consequential damages, or any damages whatsoever 
              resulting from loss of use, data, or profits, whether in an action of contract, negligence, or other tortious action, 
              arising out of or in connection with the use or performance of information available from this website.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">11. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which 
              RizaStore operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">12. Changes to Terms</h2>
            <p>
              RizaStore reserves the right to modify these terms and conditions at any time. Your continued use of the website 
              following any changes constitutes your acceptance of such changes.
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

export default TermsPage;
