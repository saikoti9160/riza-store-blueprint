
import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from '@/components/ui/badge';
import { ListOrdered, ChevronRight, Package } from 'lucide-react';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import Footer from '@/components/shared/Footer';

interface OrderProduct {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

interface Order {
  id: string;
  userId: string;
  products: OrderProduct[];
  total: number;
  subtotal: number;
  shippingFee: number;
  status: string;
  createdAt: string;
  shippingDetails: {
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    email: string;
    phone: string;
  };
  paymentMethod: string;
}

const OrderStatusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const OrderHistory = () => {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/signin', { state: { from: '/order-history' } });
      return;
    }
    
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const ordersRef = collection(db, 'orders');
        const q = query(
          ordersRef,
          where('userId', '==', currentUser.uid),
          orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        const userOrders: Order[] = [];
        
        querySnapshot.forEach((doc) => {
          userOrders.push({ id: doc.id, ...doc.data() } as Order);
        });
        
        setOrders(userOrders);
      } catch (error) {
        console.error('Error fetching orders:', error);
        toast.error('Failed to load your orders');
      } finally {
        setLoading(false);
      }
    };
    
    fetchOrders();
  }, [currentUser, navigate]);

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMMM dd, yyyy');
    } catch (error) {
      return 'Invalid date';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-playfair text-3xl text-riza-brown flex items-center">
            <ListOrdered className="mr-2 h-6 w-6" /> My Orders
          </h1>
          <Button 
            variant="outline" 
            className="border-riza-brown text-riza-brown"
            onClick={() => navigate('/shop')}
          >
            Continue Shopping
          </Button>
        </div>
        
        {loading ? (
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-28 bg-gray-100 rounded-lg"></div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 bg-riza-beige/30 rounded-lg">
            <Package className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h2 className="text-xl font-medium text-gray-500 mb-2">No orders found</h2>
            <p className="text-gray-400 mb-6">You haven't placed any orders yet</p>
            <Button 
              onClick={() => navigate('/shop')}
              className="bg-riza-brown hover:bg-riza-brown/90"
            >
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Accordion type="single" collapsible className="w-full">
              {orders.map((order, index) => (
                <AccordionItem key={order.id} value={order.id} className="border rounded-lg overflow-hidden">
                  <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 w-full text-left">
                      <div className="flex items-center">
                        <span className="font-medium mr-2">Order #{order.id.slice(-6)}</span>
                        <Badge className={OrderStatusColors[order.status] || 'bg-gray-100 text-gray-800'}>
                          {order.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatDate(order.createdAt)}
                      </div>
                      <div className="text-sm font-medium text-right">
                        ₹{order.total.toFixed(2)}
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <h3 className="font-medium mb-2">Shipping Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="font-medium">{order.shippingDetails.name}</p>
                          <p>{order.shippingDetails.address}</p>
                          <p>{order.shippingDetails.city}, {order.shippingDetails.state} {order.shippingDetails.zip}</p>
                        </div>
                        <div>
                          <p><strong>Email:</strong> {order.shippingDetails.email}</p>
                          <p><strong>Phone:</strong> {order.shippingDetails.phone}</p>
                          <p><strong>Payment Method:</strong> {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</p>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="font-medium mb-2">Products</h3>
                    <div className="space-y-3">
                      {order.products.map((product, idx) => (
                        <div key={idx} className="flex border-b pb-3">
                          <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden mr-3 flex-shrink-0">
                            <img
                              src={product.imageUrl || `https://placehold.co/100x100?text=${product.name}`}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-grow justify-between">
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-sm text-gray-500">Qty: {product.quantity}</p>
                            </div>
                            <div className="text-right">
                              <p>₹{product.price.toFixed(2)}</p>
                              <p className="text-sm text-gray-500">
                                Subtotal: ₹{(product.price * product.quantity).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4 border-t pt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Subtotal:</span>
                        <span>₹{order.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Shipping:</span>
                        <span>{order.shippingFee === 0 ? 'Free' : `₹${order.shippingFee.toFixed(2)}`}</span>
                      </div>
                      <div className="flex justify-between font-medium">
                        <span>Total:</span>
                        <span>₹{order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </div>
      <Footer variant="simple" />
    </div>
  );
};

export default OrderHistory;
