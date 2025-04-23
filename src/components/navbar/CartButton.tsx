
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

interface CartButtonProps {
  cartItemCount: number;
}

export const CartButton = ({ cartItemCount }: CartButtonProps) => (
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
);
