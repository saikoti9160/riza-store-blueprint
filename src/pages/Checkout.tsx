
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useShippingSettings } from '@/hooks/useShippingSettings';
import { addOrder } from '@/lib/firebase';
import { toast } from 'sonner';
import Footer from '@/components/shared/Footer';
import { ShippingForm } from '@/components/checkout/ShippingForm';
import { PaymentMethodSelector } from '@/components/checkout/PaymentMethodSelector';
import { OrderSummary } from '@/components/checkout/OrderSummary';

const Checkout = () => {
  const { currentUser } = useAuth();
  const { cart, cartTotal, clearCart } = useCart();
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
  const { calculateShippingFee } = useShippingSettings();
  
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
      
      // Calculate final amounts
      const shippingFee = calculateShippingFee(subtotal);
      const total = subtotal + shippingFee;
      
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
              <ShippingForm 
                name={name}
                setName={setName}
                email={email}
                setEmail={setEmail}
                phone={phone}
                setPhone={setPhone}
                address={address}
                setAddress={setAddress}
                city={city}
                setCity={setCity}
                state={state}
                setState={setState}
                zip={zip}
                setZip={setZip}
              />
              
              <PaymentMethodSelector 
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
              />
              
              <Button
                type="submit"
                className="w-full bg-riza-brown text-white hover:bg-riza-brown/90"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : `Place Order - ₹${(subtotal + calculateShippingFee(subtotal)).toFixed(2)}`}
              </Button>
            </form>
          </div>
          
          {/* Order Summary */}
          <OrderSummary 
            orderItems={orderItems}
            subtotal={subtotal}
          />
        </div>
      </div>
      <Footer variant="simple" />
    </div>
  );
};

export default Checkout;
