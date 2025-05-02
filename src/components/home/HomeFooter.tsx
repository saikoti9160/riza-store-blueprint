
import { Link } from "react-router-dom";

const HomeFooter = () => {
  return (
    <footer className="bg-riza-brown text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-medium mb-4">RizaStore</h3>
            <p className="text-white/80">
              Premium eco-friendly mugs made from rice husk.
              Sip sustainably, live beautifully.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-medium mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/shop" className="text-white/80 hover:text-white">Shop</Link></li>
              <li><Link to="/brand" className="text-white/80 hover:text-white">Our Brand</Link></li>
              <li><Link to="/about" className="text-white/80 hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-white/80 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-medium mb-4">Contact Us</h3>
            <address className="not-italic text-white/80">
              <p>Email: info@rizastore.com</p>
              <p>Phone: +1 (555) 123-4567</p>
            </address>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
          <p>&copy; {new Date().getFullYear()} RizaStore. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default HomeFooter;
