
import React from "react";
import { Link } from "react-router-dom";

interface FooterProps {
  variant?: 'default' | 'simple';
}

const Footer: React.FC<FooterProps> = ({ variant = 'default' }) => {
  if (variant === 'simple') {
    return (
      <footer className="bg-riza-beige py-6 mt-8 w-full">
        <div className="container mx-auto px-4 max-w-full">
          <div className="text-center text-gray-600">
            <p>© {new Date().getFullYear()} RizaStore. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  }
  
  return (
    <footer className="bg-riza-beige py-10 mt-16 w-full overflow-hidden">
      <div className="container mx-auto px-4 max-w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-playfair text-xl text-riza-brown mb-4">RizaStore</h3>
            <p className="text-gray-700">
              Eco-friendly products made from sustainable rice husk materials.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-riza-brown mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-gray-700 hover:text-riza-green transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-700 hover:text-riza-green transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-700 hover:text-riza-green transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/brand" className="text-gray-700 hover:text-riza-green transition-colors">
                  Our Brand
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-riza-brown mb-4">Policies</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terms" className="text-gray-700 hover:text-riza-green transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-700 hover:text-riza-green transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-gray-700 hover:text-riza-green transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-700 hover:text-riza-green transition-colors">
                  Shipping Information
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-riza-brown mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-riza-brown hover:text-riza-green transition-colors" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="text-riza-brown hover:text-riza-green transition-colors" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="text-riza-brown hover:text-riza-green transition-colors" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
            </div>
            <div className="mt-4">
              <p className="text-gray-700">hello@rizastore.com</p>
              <p className="text-gray-700">+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-300 mt-8 pt-6 text-center text-gray-600">
          <p>© {new Date().getFullYear()} RizaStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
