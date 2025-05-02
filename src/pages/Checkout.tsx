
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useShippingSettings } from '@/hooks/useShippingSettings';
import { addOrder } from '@/lib/firebase';
import { toast } from 'sonner';
import Footer from '@/components/shared/Footer';

const Checkout = () => {
  const { currentUser } = useAuth();
  const { cart, cartTotal, clearCart } = useCart();
  const { calculateShippingFee } = useShippingSettings();
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderItems, setOrderItems] = useState<any[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  
  // Calculate shipping fee using the hook
  const shippingFee = calculateShippingFee(subtotal);
  const total = subtotal + shippingFee;
  
  useEffect(() => {
    // Get cart items
    if (cart && cart.length > 0) {
      setOrderItems(cart.map(item => ({
        product: item,
        quantity: item.quantity,
        totalPrice: item.price * item.quantity
      })));
      setSubtotal(cartTotal);
    } else {
      // In a real app, you would get items from cart context
      // For now, redirect to shop if no items
      navigate('/shop');
    }
    
    // Pre-fill user details if logged in
    if (currentUser?.email) {
      setEmail(currentUser.email);
    }
  }, [currentUser, navigate, cart, cartTotal]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (orderItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    
    try {
      setIsProcessing(true);
      
      // Prepare shipping details
      const shippingDetails = {
        name,
        email,
        phone,
        address,
        city,
        state,
        zip
      };
      
      // Prepare order data
      const orderData = {
        userId: currentUser?.uid || 'guest',
        products: orderItems.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price
        })),
        shippingDetails,
        total,
        subtotal,
        shippingFee,
        paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      
      // Add order to Firebase
      const orderId = await addOrder(orderData);
      
      // Clear cart after successful order
      await clearCart();
      
      // Simulate payment process (would be replaced with real payment gateway)
      setTimeout(() => {
        setIsProcessing(false);
        navigate('/order-success');
      }, 1500);
    } catch (error) {
      console.error('Error processing order:', error);
      setIsProcessing(false);
      toast.error('Failed to process your order. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-playfair text-3xl text-riza-brown mb-8 text-center">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping and Payment Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="bg-riza-beige p-6 rounded-lg">
                <h2 className="font-playfair text-xl mb-4">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="zip">PIN Code</Label>
                    <Input
                      id="zip"
                      type="text"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                </div>
              </div>
              
              <div className="bg-riza-beige p-6 rounded-lg">
                <h2 className="font-playfair text-xl mb-4">Payment Method</h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2 mb-2">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod">Cash on Delivery</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="online" id="online" disabled />
                    <Label htmlFor="online" className="text-gray-500">Online Payment (Coming Soon)</Label>
                  </div>
                </RadioGroup>
                
                {paymentMethod === 'online' && (
                  <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md text-sm">
                    <p>Online payment integration is coming soon. For now, please use Cash on Delivery.</p>
                  </div>
                )}
              </div>
              
              <Button
                type="submit"
                className="w-full bg-riza-brown text-white hover:bg-riza-brown/90"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : `Place Order - ₹${total.toFixed(2)}`}
              </Button>
            </form>
          </div>
          
          {/* Order Summary */}
          <div className="bg-riza-beige p-6 rounded-lg h-fit">
            <h2 className="font-playfair text-xl mb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {orderItems.map((item, index) => (
                <div key={index} className="flex gap-4 pb-4 border-b">
                  <div className="h-20 w-20 flex-shrink-0 bg-white rounded overflow-hidden">
                    <img 
                      src={item.product.imageUrl || "https://placehold.co/100x100?text=Product"}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-medium">{item.product.name}</h3>
                    <div className="flex justify-between text-sm text-gray-600">
                      <p>Qty: {item.quantity}</p>
                      <p>₹{(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-2 text-sm border-b pb-4 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee.toFixed(2)}`}</span>
              </div>
            </div>
            
            <div className="flex justify-between font-medium text-lg">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            
            {subtotal < (calculateShippingFee === 0 ? 0 : calculateShippingFee) && (
              <p className="mt-4 text-sm text-green-700">
                Add ₹{((calculateShippingFee === 0 ? 0 : calculateShippingFee) - subtotal).toFixed(2)} more to get free shipping!
              </p>
            )}
          </div>
        </div>
      </div>
      <Footer variant="simple" />
    </div>
  );
};

export default Checkout;
