
import { Bell, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";

interface NotificationsMenuProps {
  notifications: Array<{ id: number; message: string; link: string; }>;
}

export const NotificationsMenu = ({ notifications }: NotificationsMenuProps) => {
  const navigate = useNavigate();

  return (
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
  );
};
