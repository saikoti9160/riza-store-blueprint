
import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  User,
  Heart,
  LogOut,
  Settings,
  ShoppingBag,
  LogIn,
  UserPlus,
  ListOrdered
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';
import { toast } from 'sonner';

interface UserMenuProps {
  onLogoutClick?: () => void;
}

export const UserMenu = ({ onLogoutClick }: UserMenuProps = {}) => {
  const { currentUser, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    if (onLogoutClick) {
      onLogoutClick();
      return;
    }
    
    try {
      setIsLoading(true);
      await logout();
      toast.success("Logged out successfully");
      navigate('/');
    } catch (error) {
      console.error('Error during logout:', error);
      toast.error("Failed to logout. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
          <Avatar className="h-8 w-8">
            <AvatarImage 
              src={currentUser?.photoURL || ''} 
              alt={currentUser?.displayName || 'User'} 
            />
            <AvatarFallback className="bg-riza-brown text-white">
              {currentUser ? getInitials(currentUser.displayName || currentUser.email || 'U') : 'G'}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" ref={dropdownRef} className="min-w-[200px]">
        {currentUser ? (
          <>
            <div className="p-2">
              <p className="text-sm font-medium">{currentUser.displayName || 'User'}</p>
              <p className="text-xs text-gray-500 truncate">{currentUser.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile" className="cursor-pointer flex items-center">
                <User className="mr-2 h-4 w-4" />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/wishlist" className="cursor-pointer flex items-center">
                <Heart className="mr-2 h-4 w-4" />
                Wishlist
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/order-history" className="cursor-pointer flex items-center">
                <ListOrdered className="mr-2 h-4 w-4" />
                Order History
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleLogout} 
              disabled={isLoading}
              className="cursor-pointer text-red-500 hover:text-red-600 focus:text-red-600"
            >
              <LogOut className="mr-2 h-4 w-4" />
              {isLoading ? 'Logging out...' : 'Logout'}
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuItem asChild>
              <Link to="/signin" className="cursor-pointer flex items-center">
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/signup" className="cursor-pointer flex items-center">
                <UserPlus className="mr-2 h-4 w-4" />
                Create Account
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
