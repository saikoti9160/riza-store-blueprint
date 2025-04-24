
import { useState, useRef, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { MiniCart } from "./MiniCart";

export const CartButton = () => {
  const { cart, itemCount, isCartOpen, toggleCart, setIsCartOpen } = useCart();
  const cartBtnRef = useRef<HTMLDivElement>(null);

  // Close the cart when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartBtnRef.current && !cartBtnRef.current.contains(event.target as Node) && isCartOpen) {
        setIsCartOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCartOpen, setIsCartOpen]);

  return (
    <div className="relative" ref={cartBtnRef}>
      <Button 
        variant="ghost" 
        size="icon" 
        className="relative hover:bg-riza-green/10"
        onClick={toggleCart}
      >
        <ShoppingCart className="h-5 w-5 text-riza-brown hover:text-riza-green transition-colors duration-300" />
        {itemCount > 0 && (
          <Badge className="absolute -top-1 -right-1 bg-riza-green text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full p-0">
            {itemCount}
          </Badge>
        )}
      </Button>
      <MiniCart />
    </div>
  );
};
