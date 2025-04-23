
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Bell, ShoppingCart, User, LogOut } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: any;
  notifications: any[];
  cartItemCount: number;
  onLogoutClick: () => void;
}

export const MobileMenu = ({
  isOpen,
  onClose,
  currentUser,
  notifications,
  cartItemCount,
  onLogoutClick
}: MobileMenuProps) => {
  if (!isOpen) return null;

  return (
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
            onClick={onClose}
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
          <Link to="/checkout" onClick={onClose}>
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
              <Link to="/profile" onClick={onClose}>
                <Button variant="ghost" size="sm" className="flex items-center hover:bg-riza-green/10">
                  <User className="h-4 w-4 mr-2 text-riza-brown" /> Profile
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  onLogoutClick();
                  onClose();
                }} 
                className="flex items-center text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </Button>
            </>
          ) : (
            <Link to="/signin" onClick={onClose}>
              <Button variant="ghost" size="sm" className="flex items-center hover:bg-riza-green/10">
                <User className="h-4 w-4 mr-2 text-riza-brown" /> Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};
