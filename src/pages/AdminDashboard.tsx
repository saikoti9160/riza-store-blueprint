import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { collection, getDocs, doc, updateDoc, getDoc } from 'firebase/firestore';
import { db, sampleOrders, sampleProducts, initializeDatabase } from '@/lib/firebase';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const { currentUser, isAdmin } = useAuth();
  const [orders, setOrders] = useState(sampleOrders);
  const [products, setProducts] = useState(sampleProducts);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    // Initialize the database with sample data if needed
    const setup = async () => {
      await initializeDatabase();
      // Fetch real orders and products from Firestore
      fetchOrdersAndProducts();
    };
    
    if (currentUser && isAdmin) {
      setup();
    }
  }, [currentUser, isAdmin]);
  
  const fetchOrdersAndProducts = async () => {
    try {
      // Fetch orders
      const ordersCollection = collection(db, "orders");
      const ordersSnapshot = await getDocs(ordersCollection);
      if (!ordersSnapshot.empty) {
        const ordersList = ordersSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            userId: data.userId,
            products: data.products,
            total: data.total,
            status: data.status,
            createdAt: data.createdAt,
            address: data.address,
            paymentMethod: data.paymentMethod,
          };
        });
        setOrders(ordersList);
      }
      
      // Fetch products
      const productsCollection = collection(db, "products");
      const productsSnapshot = await getDocs(productsCollection);
      if (!productsSnapshot.empty) {
        const productsList = productsSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name,
            price: data.price,
            description: data.description,
            imageUrl: data.imageUrl,
            size: data.size,
            color: data.color,
            featured: data.featured
          };
        });
        setProducts(productsList);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to fetch data from the database");
    }
  };
  
  if (!currentUser) {
    return <Navigate to="/signin" replace />;
  }
  
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="font-playfair text-3xl text-riza-brown mb-6">Access Denied</h1>
          <p className="text-lg mb-6">You don't have permission to access the admin dashboard.</p>
          <p className="mb-6">Please sign in with an admin account.</p>
          <div className="flex justify-center">
            <Button onClick={() => window.location.href = '/signin'} className="bg-riza-brown text-white">
              Go to Sign In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    setIsLoading(true);
    try {
      // Update the order status in Firestore
      await updateDoc(doc(db, "orders", orderId), { status: newStatus });
      
      // Update the local state
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
      
      toast.success(`Order ${orderId} status updated to ${newStatus}`);
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error("Failed to update order status");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInitializeData = async () => {
    setIsLoading(true);
    try {
      const result = await initializeDatabase();
      if (result) {
        toast.success("Sample data added to database successfully!");
      }
    } catch (error) {
      console.error("Error initializing data:", error);
      toast.error("Failed to initialize data");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h1 className="font-playfair text-3xl text-riza-brown">Admin Dashboard</h1>
          <Button 
            onClick={handleInitializeData}
            disabled={isLoading}
            variant="outline"
            className="border-riza-brown text-riza-brown"
          >
            {isLoading ? "Processing..." : "Initialize Sample Data"}
          </Button>
        </div>
        
        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="grid w-full md:w-[400px] grid-cols-2 mb-8">
            <TabsTrigger value="orders">Orders Management</TabsTrigger>
            <TabsTrigger value="products">Products Management</TabsTrigger>
          </TabsList>
          
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Order Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-riza-beige">
                        <th className="border px-4 py-2 text-left">Order ID</th>
                        <th className="border px-4 py-2 text-left">Date</th>
                        <th className="border px-4 py-2 text-left">Customer</th>
                        <th className="border px-4 py-2 text-left">Total</th>
                        <th className="border px-4 py-2 text-left">Status</th>
                        <th className="border px-4 py-2 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="border px-4 py-2">{order.id}</td>
                          <td className="border px-4 py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td className="border px-4 py-2">{order.userId}</td>
                          <td className="border px-4 py-2">₹{order.total.toFixed(2)}</td>
                          <td className="border px-4 py-2">
                            <span className={`px-2 py-1 rounded text-sm ${
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                              order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="border px-4 py-2">
                            <div className="flex space-x-2">
                              <select 
                                className="border rounded px-2 py-1 text-sm"
                                value={order.status}
                                onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                                disabled={isLoading}
                              >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="products">
            <Card>
              <CardHeader>
                <CardTitle>Product Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-riza-beige">
                        <th className="border px-4 py-2 text-left">Product ID</th>
                        <th className="border px-4 py-2 text-left">Name</th>
                        <th className="border px-4 py-2 text-left">Price (₹)</th>
                        <th className="border px-4 py-2 text-left">Size</th>
                        <th className="border px-4 py-2 text-left">Color</th>
                        <th className="border px-4 py-2 text-left">Featured</th>
                        <th className="border px-4 py-2 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="border px-4 py-2">{product.id}</td>
                          <td className="border px-4 py-2">{product.name}</td>
                          <td className="border px-4 py-2">{product.price.toFixed(2)}</td>
                          <td className="border px-4 py-2">{product.size || '-'}</td>
                          <td className="border px-4 py-2">{product.color || '-'}</td>
                          <td className="border px-4 py-2">{product.featured ? 'Yes' : 'No'}</td>
                          <td className="border px-4 py-2">
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">Edit</Button>
                              <Button variant="destructive" size="sm">Delete</Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
