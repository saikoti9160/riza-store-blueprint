
import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import Footer from '@/components/shared/Footer';

const OrderSuccess = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col overflow-x-hidden">
      <Navbar />
      <div className="container mx-auto px-4 py-12 text-center flex-grow">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-12 h-12 text-green-600">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="font-playfair text-3xl text-riza-brown mb-4">Order Placed Successfully!</h1>
          
          <p className="text-gray-600 mb-8">
            Thank you for your purchase. We've received your order and will process it soon.
            You'll receive an email confirmation with the details.
          </p>
          
          <div className="bg-riza-beige p-6 rounded-lg text-left mb-8">
            <h2 className="font-medium text-xl mb-3">What's Next?</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="mr-2">1.</span>
                <span>We'll process your order within 24 hours.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">2.</span>
                <span>You'll receive an email once your order ships with tracking details.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">3.</span>
                <span>Your eco-friendly RizaStore products will be delivered in 3-5 business days.</span>
              </li>
            </ul>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop">
              <Button variant="outline" className="border-riza-brown text-riza-brown hover:bg-riza-brown/10">
                Continue Shopping
              </Button>
            </Link>
            <Link to="/profile">
              <Button className="bg-riza-brown text-white hover:bg-riza-brown/90">
                View Your Orders
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <Footer variant="simple" />
    </div>
  );
};

export default OrderSuccess;
