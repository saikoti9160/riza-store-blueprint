
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { useCart } from '@/contexts/CartContext';
import { useShippingSettings } from '@/hooks/useShippingSettings';
import { Button } from '@/components/ui/button';
import Footer from '@/components/shared/Footer';
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';

const Cart = () => {
  const { 
    cart, 
    cartTotal, 
    finalTotal,
    removeFromCart, 
    updateQuantity, 
    clearCart,
    discountAmount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();
  
  const { calculateShippingFee, settings } = useShippingSettings();
  const shippingFee = calculateShippingFee(cartTotal);
  const total = finalTotal + shippingFee;
  
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);
  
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
  
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center py-16 px-4">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-8 w-8 text-gray-400" />
            </div>
            <h1 className="text-2xl font-medium mb-2">Your cart is empty</h1>
            <p className="text-gray-500 mb-6">
              Looks like you haven't added any products to your cart yet.
            </p>
            <Link to="/shop">
              <Button className="bg-riza-brown text-white hover:bg-riza-brown/90">
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
        <Footer variant="simple" />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-white flex flex-col overflow-x-hidden">
      <Navbar />
      <div className="container mx-auto px-4 py-12 flex-grow">
        <h1 className="font-playfair text-3xl text-riza-brown mb-8 text-center">Your Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left py-3 px-4">Product</th>
                    <th className="text-center py-3 px-4">Quantity</th>
                    <th className="text-right py-3 px-4">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          <div className="h-16 w-16 flex-shrink-0 bg-gray-100 rounded overflow-hidden mr-4">
                            <img 
                              src={item.imageUrl || "https://placehold.co/100x100?text=Product"}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm sm:text-base">{item.name}</h3>
                            <p className="text-gray-500 text-sm">₹{item.price.toFixed(2)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center space-x-2">
                          <button 
                            onClick={() => handleDecreaseQuantity(item.id, item.quantity)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => handleIncreaseQuantity(item.id, item.quantity)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex justify-end items-center">
                          <span className="mr-4">₹{(item.price * item.quantity).toFixed(2)}</span>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-4 border-t flex justify-between">
                <Button 
                  variant="ghost" 
                  onClick={() => clearCart()}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  Clear Cart
                </Button>
                <Link to="/shop">
                  <Button variant="outline">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div>
            <div className="bg-riza-beige p-6 rounded-lg sticky top-24">
              <h2 className="font-playfair text-xl mb-4">Order Summary</h2>
              
              <div className="space-y-2 text-sm border-b pb-4 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                
                {appliedCoupon && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-₹{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee.toFixed(2)}`}</span>
                </div>
              </div>
              
              <div className="flex justify-between font-medium text-lg mb-6">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              
              <Link to="/checkout">
                <Button className="w-full bg-riza-brown text-white hover:bg-riza-brown/90 mb-4">
                  Proceed to Checkout
                </Button>
              </Link>
              
              {cartTotal < settings.freeShippingThreshold && shippingFee > 0 && (
                <p className="text-sm text-green-700 text-center mt-2">
                  Add ₹{(settings.freeShippingThreshold - cartTotal).toFixed(2)} more to get free shipping!
                </p>
              )}
              
              {/* Coupon code section - could be implemented in the future */}
            </div>
          </div>
        </div>
      </div>
      <Footer variant="simple" />
    </div>
  );
};

export default Cart;
