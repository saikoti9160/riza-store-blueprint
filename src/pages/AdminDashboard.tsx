import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import AdminDashboardStats from '@/components/AdminDashboardStats';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { collection, getDocs } from 'firebase/firestore';
import { db, initializeDatabase } from '@/lib/firebase';
import { toast } from 'sonner';
import { Package } from 'lucide-react';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    fetchOrdersAndProducts();
  }, []);
  
  const fetchOrdersAndProducts = async () => {
    try {
      setIsLoading(true);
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
        fetchOrdersAndProducts();
      }
    } catch (error) {
      console.error("Error initializing data:", error);
      toast.error("Failed to initialize data");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Overview</h2>
        <Button 
          onClick={handleInitializeData}
          disabled={isLoading}
          variant="outline"
        >
          {isLoading ? "Processing..." : "Initialize Sample Data"}
        </Button>
      </div>
      
      <AdminDashboardStats orders={orders} />
      
      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {orders.length > 0 ? (
              <div className="space-y-2">
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className="flex justify-between items-center p-2 border rounded hover:bg-accent">
                    <div className="flex flex-col">
                      <span className="font-medium">Order #{order.id.substring(0, 6)}</span>
                      <span className="text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">₹{order.total.toFixed(2)}</span>
                      <span className={`px-2 py-1 text-xs rounded ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No recent orders found.</p>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Top Products</CardTitle>
          </CardHeader>
          <CardContent>
            {products.length > 0 ? (
              <div className="space-y-2">
                {products.slice(0, 5).map((product) => (
                  <div key={product.id} className="flex justify-between items-center p-2 border rounded hover:bg-accent">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded" />
                        ) : (
                          <Package className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                      <span className="font-medium">{product.name}</span>
                    </div>
                    <span className="font-medium">₹{product.price?.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No products found.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
