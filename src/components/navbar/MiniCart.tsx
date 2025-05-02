
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useShippingSettings } from '@/hooks/useShippingSettings';
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShoppingCart, X, Plus, Minus } from "lucide-react";

export const MiniCart = () => {
  const { 
    cart, 
    cartTotal, 
    finalTotal, 
    discountAmount,
    appliedCoupon,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    setIsCartOpen
  } = useCart();
  
  const { calculateShippingFee, settings } = useShippingSettings();
  const navigate = useNavigate();

  const handleIncreaseQuantity = (productId: string, currentQuantity: number) => {
    updateQuantity(productId, currentQuantity + 1);
  };

  const handleDecreaseQuantity = (productId: string, currentQuantity: number) => {
    if (currentQuantity > 1) {
      updateQuantity(productId, currentQuantity - 1);
    } else {
      removeFromCart(productId);
    }
  };
  
  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  // Get shipping fee based on cart total
  const shippingFee = calculateShippingFee(cartTotal);

  if (!isCartOpen) return null;

  return (
    <div className="absolute top-full right-0 mt-2 w-80 md:w-96 bg-white rounded-md shadow-lg z-50 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-medium text-lg flex items-center">
          <ShoppingCart className="h-5 w-5 mr-2" />
          Your Cart
        </h3>
        <button
          onClick={() => setIsCartOpen(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="p-6 text-center">
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <Link to="/shop">
            <Button 
              onClick={() => setIsCartOpen(false)}
              variant="outline" 
              className="text-riza-brown border-riza-brown hover:bg-riza-brown/10"
            >
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <ScrollArea className="max-h-80">
            <div className="p-4">
              {cart.map((item) => (
                <div key={item.id} className="flex py-2 border-b">
                  <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden mr-3">
                    <img
                      src={item.imageUrl || 'https://placehold.co/100x100?text=Product'}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      ₹{item.price.toFixed(2)} × {item.quantity}
                    </p>
                    <div className="flex items-center mt-1">
                      <button 
                        onClick={() => handleDecreaseQuantity(item.id, item.quantity)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="mx-2 text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => handleIncreaseQuantity(item.id, item.quantity)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto text-red-500 hover:text-red-700 text-xs"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          <div className="p-4 bg-gray-50">
            <div className="flex justify-between mb-1 text-sm">
              <span>Subtotal:</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            
            {appliedCoupon && (
              <div className="flex justify-between mb-1 text-sm text-green-600">
                <span>Discount ({appliedCoupon.code}):</span>
                <span>-₹{discountAmount.toFixed(2)}</span>
              </div>
            )}
            
            <div className="flex justify-between text-sm mb-1">
              <span>Shipping:</span>
              <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee.toFixed(2)}`}</span>
            </div>
            
            <div className="flex justify-between mt-2 font-medium">
              <span>Total:</span>
              <span>₹{(finalTotal + shippingFee).toFixed(2)}</span>
            </div>
            
            {cartTotal < settings.freeShippingThreshold && (
              <p className="text-xs text-green-600 mt-1">
                Add ₹{(settings.freeShippingThreshold - cartTotal).toFixed(2)} more for free shipping
              </p>
            )}
            
            <div className="mt-4 space-y-2">
              <Link to="/cart" onClick={() => setIsCartOpen(false)}>
                <Button className="w-full bg-riza-brown hover:bg-riza-brown/90">
                  View Cart
                </Button>
              </Link>
              <Button 
                variant="outline" 
                onClick={handleCheckout} 
                className="w-full border-riza-brown text-riza-brown hover:bg-riza-brown/10"
              >
                Checkout
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
