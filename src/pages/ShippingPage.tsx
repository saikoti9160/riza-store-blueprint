
import React from 'react';
import CustomerLayout from '@/components/CustomerLayout';

const ShippingPage = () => {
  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-playfair text-4xl md:text-5xl text-center text-riza-brown mb-12">
            Shipping Information
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <h2 className="font-playfair text-2xl text-riza-brown mb-4">Shipping Methods</h2>
            <p>
              At RizaStore, we offer several shipping options to ensure your eco-friendly products 
              reach you in a timely manner. Our standard shipping options include:
            </p>
            
            <div className="bg-riza-beige p-6 rounded-lg my-6">
              <h3 className="font-medium text-riza-brown text-xl mb-3">Domestic Shipping</h3>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <span className="font-medium">Standard Shipping:</span> 5-7 business days ($4.99)
                </li>
                <li>
                  <span className="font-medium">Express Shipping:</span> 2-3 business days ($9.99)
                </li>
                <li>
                  <span className="font-medium">Next Day Shipping:</span> Next business day ($19.99)
                </li>
              </ul>
              
              <h3 className="font-medium text-riza-brown text-xl mt-6 mb-3">International Shipping</h3>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <span className="font-medium">Standard International:</span> 10-14 business days ($14.99)
                </li>
                <li>
                  <span className="font-medium">Express International:</span> 5-7 business days ($24.99)
                </li>
              </ul>
            </div>
            
            <p>
              Please note that shipping times are estimates and may vary based on your location and 
              other factors outside our control.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">Free Shipping</h2>
            <p>
              We offer <span className="font-medium">FREE Standard Shipping</span> on all orders over $75 (domestic orders only).
              International orders and expedited shipping options are not eligible for free shipping.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">Order Processing</h2>
            <p>
              All orders are processed within 1-2 business days. Orders placed after 2:00 PM EST 
              will be processed the next business day. Orders placed on weekends or holidays will 
              be processed on the next business day.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">Tracking Your Order</h2>
            <p>
              Once your order has been shipped, you will receive a confirmation email with tracking 
              information. You can also track your order by logging into your account on our website 
              or by contacting our customer service team.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">Shipping Restrictions</h2>
            <p>
              We currently ship to most countries worldwide. However, there may be restrictions on 
              shipping certain products to specific countries due to customs regulations. If you are 
              uncertain about whether we ship to your location, please contact our customer service team.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">Customs and Import Duties</h2>
            <p>
              For international orders, please note that you may be subject to import duties and taxes, 
              which are levied once the package reaches your country. Additional charges for customs 
              clearance are the responsibility of the recipient. We have no control over these charges 
              and cannot predict what they may be.
            </p>
            
            <h2 className="font-playfair text-2xl text-riza-brown mt-8 mb-4">Delivery Issues</h2>
            <p>
              If you experience any issues with your delivery, such as damaged products or missing items, 
              please contact our customer service team within 7 days of receiving your order. We will work 
              with you to resolve any problems as quickly as possible.
            </p>
            
            <p className="mt-8">
              If you have any questions about our shipping policies, please contact us at 
              shipping@rizastore.com or call us at +1 (555) 123-4567.
            </p>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default ShippingPage;
