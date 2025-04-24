
import { User, LogOut, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserMenuProps {
  currentUser: any;
  isAdmin: boolean;
  onLogoutClick: () => void;
}

export const UserMenu = ({ currentUser, isAdmin, onLogoutClick }: UserMenuProps) => {
  const navigate = useNavigate();
  
  if (!currentUser) {
    return (
      <Link to="/signin">
        <Button variant="ghost" size="icon" className="hover:bg-riza-green/10">
          <User className="h-5 w-5 text-riza-brown hover:text-riza-green transition-colors duration-300" />
        </Button>
      </Link>
    );
  }

  return (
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
        <DropdownMenuItem asChild>
          <Link to="/" className="cursor-pointer">
            <Home className="w-4 h-4 mr-2" />
            Home
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onLogoutClick} className="text-red-600 cursor-pointer">
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
