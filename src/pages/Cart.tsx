import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { TrashIcon, MinusIcon, PlusIcon, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const Cart = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    cartTotal,
    discountAmount,
    finalTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();
  
  const [couponCode, setCouponCode] = useState("");
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const navigate = useNavigate();
  
  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };
  
  const handleCouponSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    
    setIsApplyingCoupon(true);
    const success = await applyCoupon(couponCode);
    if (success) {
      setCouponCode("");
    }
    setIsApplyingCoupon(false);
  };
  
  const handleRemoveCoupon = () => {
    removeCoupon();
  };
  
  const handleCheckout = () => {
    navigate('/checkout');
  };
  
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 py-24">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-8 flex justify-center">
                <ShoppingCart className="w-24 h-24 text-gray-300" />
              </div>
              <h1 className="font-playfair text-3xl mb-4">Your Cart is Empty</h1>
              <p className="text-gray-600 mb-8">
                Looks like you haven't added any items to your cart yet.
              </p>
              <Link to="/shop">
                <Button className="bg-riza-brown text-white hover:bg-riza-brown/90 px-10 py-6 text-lg rounded-full">
                  Start Shopping
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-24">
        <h1 className="font-playfair text-3xl md:text-4xl text-riza-brown mb-8">Your Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[120px]">Product</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Subtotal</TableHead>
                    <TableHead className="w-[50px]">Action</TableHead>
                  </TableRow>
                </TableHeader>
                
                <TableBody>
                  {cart.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden">
                          <img 
                            src={item.imageUrl || 'https://placehold.co/150x150?text=Product'} 
                            alt={item.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <h3 className="font-medium">{item.name}</h3>
                          {item.color && <p className="text-sm text-gray-500">Color: {item.color}</p>}
                          {item.size && <p className="text-sm text-gray-500">Size: {item.size}</p>}
                        </div>
                      </TableCell>
                      <TableCell>₹{item.price.toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span className="mx-3">{item.quantity}</span>
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <PlusIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              <div className="p-4 border-t flex justify-between items-center">
                <Button 
                  variant="outline" 
                  onClick={clearCart}
                  className="text-red-500 border-red-500 hover:bg-red-50"
                >
                  Clear Cart
                </Button>
                <Link to="/shop">
                  <Button variant="outline">Continue Shopping</Button>
                </Link>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-24">
              <h2 className="font-playfair text-xl mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                
                {appliedCoupon && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({appliedCoupon.discountPercent}%)</span>
                    <span>-₹{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="border-t pt-3 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-lg">₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>
              
              {appliedCoupon ? (
                <div className="mb-6 bg-green-50 p-3 rounded-md border border-green-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-green-700 text-sm font-medium">
                        Coupon: {appliedCoupon.code}
                      </p>
                      <p className="text-green-600 text-xs">
                        {appliedCoupon.discountPercent}% discount applied
                      </p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={handleRemoveCoupon}
                      className="text-red-500 h-8"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCouponSubmit} className="mb-6">
                  <p className="text-sm mb-2">Have a coupon?</p>
                  <div className="flex gap-2">
                    <Input 
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter coupon code"
                      className="flex-1"
                    />
                    <Button 
                      type="submit" 
                      variant="outline"
                      disabled={isApplyingCoupon || !couponCode.trim()}
                    >
                      Apply
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Try: WELCOME10, RIZA20, or SUMMER15
                  </p>
                </form>
              )}
              
              <Button 
                onClick={handleCheckout}
                className="w-full bg-riza-brown hover:bg-riza-brown/90 text-white"
              >
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
