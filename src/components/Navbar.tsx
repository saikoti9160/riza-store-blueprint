
import { Button } from "@/components/ui/button";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

export const Navbar = () => {
  const { currentUser, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/';
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const getHomeLink = () => {
    if (isAdmin) {
      return "/admin";
    }
    return "/";
  };

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to={getHomeLink()} className="font-playfair text-2xl text-riza-brown">
          RizaStore
        </Link>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden text-riza-brown"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
        
        {/* Desktop nav */}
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

        {/* Action buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/checkout" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5 text-riza-brown" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 bg-riza-brown text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full p-0">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </Link>
          
          {currentUser ? (
            <div className="flex items-center space-x-2">
              <Link to={isAdmin ? "/admin" : "/profile"}>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5 text-riza-brown" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-5 w-5 text-riza-brown" />
              </Button>
            </div>
          ) : (
            <Link to="/signin">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5 text-riza-brown" />
              </Button>
            </Link>
          )}
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t py-2">
          <div className="container mx-auto px-4 space-y-2">
            <Link to="/shop" className="block py-2 text-riza-brown hover:text-riza-green transition-colors">
              Shop
            </Link>
            <Link to="/brand" className="block py-2 text-riza-brown hover:text-riza-green transition-colors">
              Our Brand
            </Link>
            <Link to="/about" className="block py-2 text-riza-brown hover:text-riza-green transition-colors">
              About
            </Link>
            <Link to="/contact" className="block py-2 text-riza-brown hover:text-riza-green transition-colors">
              Contact
            </Link>
            <div className="flex items-center space-x-4 pt-2 border-t">
              <Link to="/checkout" className="relative">
                <Button variant="ghost" size="sm" className="flex items-center">
                  <ShoppingCart className="h-4 w-4 mr-2 text-riza-brown" /> Cart
                  {cartItemCount > 0 && (
                    <Badge className="ml-1 bg-riza-brown text-white">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </Link>
              
              {currentUser ? (
                <>
                  <Link to={isAdmin ? "/admin" : "/profile"}>
                    <Button variant="ghost" size="sm" className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-riza-brown" /> Profile
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={handleLogout} className="flex items-center">
                    <LogOut className="h-4 w-4 mr-2 text-riza-brown" /> Logout
                  </Button>
                </>
              ) : (
                <Link to="/signin">
                  <Button variant="ghost" size="sm" className="flex items-center">
                    <User className="h-4 w-4 mr-2 text-riza-brown" /> Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
