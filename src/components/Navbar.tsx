
import { Button } from "@/components/ui/button";
import { ShoppingCart, User, LogOut, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

export const Navbar = () => {
  const { currentUser, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notifications] = useState([
    { id: 1, message: "Welcome to RizaStore!" },
    { id: 2, message: "Check out our new products" }
  ]);
  
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      window.location.href = '/';
    } catch (error) {
      console.error("Error logging out:", error);
      toast.error("Error logging out");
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
          {isAdmin && (
            <Link to="/admin" className="text-riza-brown hover:text-riza-green transition-colors">
              Admin
            </Link>
          )}
        </div>

        {/* Action buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {currentUser && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5 text-riza-brown" />
                  {notifications.length > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-riza-brown text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full p-0">
                      {notifications.length}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.map((notification) => (
                  <DropdownMenuItem key={notification.id}>
                    {notification.message}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5 text-riza-brown" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{currentUser.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile">Profile</Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link to="/admin">Admin Dashboard</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleLogout}>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
            {isAdmin && (
              <Link to="/admin" className="block py-2 text-riza-brown hover:text-riza-green transition-colors">
                Admin
              </Link>
            )}
            <div className="flex items-center space-x-4 pt-2 border-t">
              {currentUser && (
                <Button variant="ghost" size="sm" className="flex items-center">
                  <Bell className="h-4 w-4 mr-2 text-riza-brown" />
                  Notifications
                  {notifications.length > 0 && (
                    <Badge className="ml-1 bg-riza-brown text-white">
                      {notifications.length}
                    </Badge>
                  )}
                </Button>
              )}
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
