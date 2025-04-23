import { Button } from "@/components/ui/button";
import { ShoppingCart, User, LogOut, Bell, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { motion } from "framer-motion";

export const Navbar = () => {
  const { currentUser, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const navigate = useNavigate();
  
  // Show only the latest 5 notifications
  const [notifications] = useState([
    { id: 1, message: "Welcome to RizaStore!", link: "/" },
    { id: 2, message: "Check out our new products", link: "/shop" }
  ].slice(0, 5));
  
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    setShowLogoutDialog(false);
    try {
      await logout();
      toast.success("Logged out successfully");
      navigate('/');
    } catch (error) {
      console.error("Error logging out:", error);
      toast.error("Error logging out");
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md' 
            : 'bg-white'
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/" 
              className="font-playfair text-2xl text-riza-brown hover:text-riza-green transition-colors duration-300"
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-r from-riza-brown to-riza-green bg-clip-text text-transparent"
              >
                RizaStore
              </motion.span>
            </Link>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden text-riza-brown hover:text-riza-green transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
            
            {/* Desktop nav */}
            <div className="hidden md:flex items-center space-x-8">
              <motion.div 
                className="flex space-x-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {[
                  { to: "/shop", text: "Shop" },
                  { to: "/brand", text: "Our Brand" },
                  { to: "/about", text: "About" },
                  { to: "/contact", text: "Contact" },
                ].map((link, index) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="relative text-riza-brown hover:text-riza-green transition-colors duration-300 group"
                  >
                    {link.text}
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-riza-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </Link>
                ))}
              </motion.div>
            </div>

            {/* Action buttons */}
            <motion.div 
              className="hidden md:flex items-center space-x-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {currentUser && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative hover:bg-riza-green/10">
                      <Bell className="h-5 w-5 text-riza-brown hover:text-riza-green transition-colors duration-300" />
                      {notifications.length > 0 && (
                        <Badge className="absolute -top-1 -right-1 bg-riza-green text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full p-0">
                          {notifications.length}
                        </Badge>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64">
                    <DropdownMenuLabel>Recent Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {notifications.map((notification) => (
                      <DropdownMenuItem 
                        key={notification.id} 
                        className="py-2 cursor-pointer"
                        onClick={() => navigate(notification.link)}
                      >
                        <span className="flex-1">{notification.message}</span>
                        <ChevronRight className="h-4 w-4" />
                      </DropdownMenuItem>
                    ))}
                    {notifications.length === 5 && (
                      <DropdownMenuItem className="py-2 text-sm text-gray-500">
                        See more notifications...
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              <Link to="/checkout">
                <Button variant="ghost" size="icon" className="relative hover:bg-riza-green/10">
                  <ShoppingCart className="h-5 w-5 text-riza-brown hover:text-riza-green transition-colors duration-300" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-riza-green text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full p-0">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </Link>
              
              {currentUser ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="hover:bg-riza-green/10">
                      <User className="h-5 w-5 text-riza-brown hover:text-riza-green transition-colors duration-300" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>{currentUser.email}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="cursor-pointer">Profile</Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="cursor-pointer">Admin Dashboard</Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => setShowLogoutDialog(true)} className="text-red-600 cursor-pointer">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/signin">
                  <Button variant="ghost" size="icon" className="hover:bg-riza-green/10">
                    <User className="h-5 w-5 text-riza-brown hover:text-riza-green transition-colors duration-300" />
                  </Button>
                </Link>
              )}
            </motion.div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-t py-4"
          >
            <div className="container mx-auto px-4 space-y-3">
              {[
                { to: "/shop", text: "Shop" },
                { to: "/brand", text: "Our Brand" },
                { to: "/about", text: "About" },
                { to: "/contact", text: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block py-2 text-riza-brown hover:text-riza-green transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.text}
                </Link>
              ))}
              <div className="flex items-center space-x-4 pt-3 border-t">
                {currentUser && (
                  <Button variant="ghost" size="sm" className="flex items-center hover:bg-riza-green/10">
                    <Bell className="h-4 w-4 mr-2 text-riza-brown" />
                    Notifications
                    {notifications.length > 0 && (
                      <Badge className="ml-2 bg-riza-green text-white">
                        {notifications.length}
                      </Badge>
                    )}
                  </Button>
                )}
                <Link to="/checkout" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="flex items-center hover:bg-riza-green/10">
                    <ShoppingCart className="h-4 w-4 mr-2 text-riza-brown" /> Cart
                    {cartItemCount > 0 && (
                      <Badge className="ml-2 bg-riza-green text-white">
                        {cartItemCount}
                      </Badge>
                    )}
                  </Button>
                </Link>
                
                {currentUser ? (
                  <>
                    <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="ghost" size="sm" className="flex items-center hover:bg-riza-green/10">
                        <User className="h-4 w-4 mr-2 text-riza-brown" /> Profile
                      </Button>
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setShowLogoutDialog(true);
                        setIsMenuOpen(false);
                      }} 
                      className="flex items-center text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4 mr-2" /> Logout
                    </Button>
                  </>
                ) : (
                  <Link to="/signin" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="flex items-center hover:bg-riza-green/10">
                      <User className="h-4 w-4 mr-2 text-riza-brown" /> Sign In
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Add logout confirmation dialog */}
        <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Logout</DialogTitle>
              <DialogDescription>
                Are you sure you want to logout from your account?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={() => setShowLogoutDialog(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleLogout}>
                Logout
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.nav>
    </>
  );
};
