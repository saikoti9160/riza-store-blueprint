
import { Button } from "@/components/ui/button";
import { ShoppingCart, User } from "lucide-react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="font-playfair text-2xl text-riza-brown">
          RizaStore
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/shop" className="text-riza-brown hover:text-riza-green transition-colors">
            Shop
          </Link>
          <Link to="/brand" className="text-riza-brown hover:text-riza-green transition-colors">
            Our Brand
          </Link>
          <Link to="/about" className="text-riza-brown hover:text-riza-green transition-colors">
            About
          </Link>
          <Link to="/contact" className="text-riza-brown hover:text-riza-green transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5 text-riza-brown" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5 text-riza-brown" />
          </Button>
        </div>
      </div>
    </nav>
  );
};
