
import React from 'react';
import { Navbar } from '@/components/Navbar';

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-playfair text-4xl text-riza-brown mb-8">Refund Policy</h1>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <section className="mb-8">
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Our Guarantee
              </h2>
              <p>
                At RizaStore, we take great pride in the quality and craftsmanship of our products.
                We're confident that you'll love your purchase, but we understand that sometimes a
                return is necessary. We've created this refund policy to ensure a smooth and
                transparent process for those rare occasions.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Return Eligibility
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Items can be returned within 30 days of receipt.</li>
                <li>Products must be unused, unwashed, and in their original packaging.</li>
                <li>Proof of purchase (order number, receipt) is required for all returns.</li>
                <li>Personalized or custom-made items are not eligible for return unless defective.</li>
                <li>Sale items are final sale and cannot be returned unless defective.</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Return Process
              </h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Contact our customer service team at returns@rizastore.com to initiate a return.</li>
                <li>Include your order number, the items you wish to return, and the reason for the return.</li>
                <li>Our team will provide you with a Return Authorization Number and shipping instructions.</li>
                <li>Package your return securely, including the Return Authorization Number.</li>
                <li>Ship the package to the address provided in the return instructions.</li>
              </ol>
            </section>
            
            <section className="mb-8">
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Refund Process
              </h2>
              <p>
                Once we receive your returned items and they are approved:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Refunds will be processed to the original payment method within 5-7 business days.</li>
                <li>The refund will include the cost of the item(s) but not the original shipping cost (unless the return is due to our error).</li>
                <li>You will receive an email confirmation when your refund has been processed.</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Damaged or Defective Items
              </h2>
              <p>
                If you receive a damaged or defective item:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Contact us within 48 hours of receipt with photos of the damage.</li>
                <li>We will arrange for a replacement or refund at our discretion.</li>
                <li>In these cases, we will cover the return shipping cost.</li>
              </ul>
            </section>
            
            <section>
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Questions?
              </h2>
              <p>
                If you have any questions about our refund policy, please contact our customer
                service team at support@rizastore.com or call us at +1 (555) 123-4567 during
                business hours (Monday-Friday, 9 AM - 5 PM EST).
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
