
import { Button } from "@/components/ui/button";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

export const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/';
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="font-playfair text-2xl text-riza-brown">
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
          <Link to="/checkout">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5 text-riza-brown" />
            </Button>
          </Link>
          
          {currentUser ? (
            <div className="flex items-center space-x-2">
              <Link to="/profile">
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
              <Link to="/checkout">
                <Button variant="ghost" size="sm" className="flex items-center">
                  <ShoppingCart className="h-4 w-4 mr-2 text-riza-brown" /> Cart
                </Button>
              </Link>
              
              {currentUser ? (
                <>
                  <Link to="/profile">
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
