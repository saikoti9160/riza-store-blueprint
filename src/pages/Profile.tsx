
import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { sampleOrders } from '@/lib/firebase';

const Profile = () => {
  const { currentUser, logout, userRole } = useAuth();
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    // In a real app, you would fetch the user's orders from Firestore
    // For now, we'll just use sample data
    const userOrders = sampleOrders;
    setOrders(userOrders);
  }, [currentUser]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  if (!currentUser) {
    return <Navigate to="/signin" replace />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-playfair text-3xl text-riza-brown mb-6">Your Profile</h1>
          
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full md:w-[400px] grid-cols-2 mb-8">
              <TabsTrigger value="profile">Profile Details</TabsTrigger>
              <TabsTrigger value="orders">Order History</TabsTrigger>
            </TabsList>
            
            <TabsContent value="profile">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div className="bg-riza-beige p-6 rounded-lg">
                      <h2 className="font-medium text-xl mb-4">Account Information</h2>
                      
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg font-medium">Email</h3>
                          <p className="text-gray-600">{currentUser.email}</p>
                        </div>
                        
                        {currentUser.displayName && (
                          <div>
                            <h3 className="text-lg font-medium">Name</h3>
                            <p className="text-gray-600">{currentUser.displayName}</p>
                          </div>
                        )}
                        
                        <div>
                          <h3 className="text-lg font-medium">Role</h3>
                          <p className="text-gray-600 capitalize">{userRole || "User"}</p>
                        </div>
                        
                        <div>
                          <h3 className="text-lg font-medium">Account Created</h3>
                          <p className="text-gray-600">
                            {currentUser.metadata.creationTime ? 
                              new Date(currentUser.metadata.creationTime).toLocaleDateString() : 
                              'Not available'}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="border-red-500 text-red-500 hover:bg-red-50"
                      onClick={handleLogout}
                    >
                      Sign Out
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="orders">
              <Card>
                <CardContent className="pt-6">
                  <h2 className="font-medium text-xl mb-4">Your Order History</h2>
                  
                  {orders.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>You haven't placed any orders yet.</p>
                      <Button 
                        className="mt-4 bg-riza-brown text-white hover:bg-riza-brown/90"
                        onClick={() => window.location.href = '/shop'}
                      >
                        Start Shopping
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {orders.map((order) => (
                        <div key={order.id} className="bg-riza-beige/30 p-6 rounded-lg">
                          <div className="flex flex-wrap justify-between items-center mb-4">
                            <div>
                              <h3 className="font-medium">Order #{order.id}</h3>
                              <p className="text-sm text-gray-600">
                                Placed on {new Date(order.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <div>
                              <span className={`px-2 py-1 rounded text-sm ${
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </span>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            {order.products.map((item, index) => (
                              <div key={index} className="flex items-center gap-4 pb-3 border-b">
                                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded bg-gray-200">
                                  <img 
                                    src="https://placehold.co/100x100?text=Product" 
                                    alt="Product"
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <div className="flex-grow">
                                  <h4 className="text-sm font-medium">Product ID: {item.productId}</h4>
                                  <p className="text-xs text-gray-600">Quantity: {item.quantity}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          <div className="mt-4 pt-3 border-t flex justify-between items-center">
                            <p className="font-medium">Total: ₹{order.total.toFixed(2)}</p>
                            <Button variant="outline" size="sm">View Details</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Profile;
