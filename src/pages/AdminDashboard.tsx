
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';

const AdminDashboard = () => {
  const { currentUser } = useAuth();
  
  // This is a simple placeholder - in a real app, you would check if the user has admin privileges
  const isAdmin = currentUser?.email === "admin@rizastore.com"; // Example admin check
  
  if (!currentUser || !isAdmin) {
    return <Navigate to="/signin" replace />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-playfair text-3xl text-riza-brown mb-6">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-riza-beige p-6 rounded-lg shadow">
            <h2 className="font-medium text-xl mb-4">Manage Products</h2>
            <p className="text-gray-600 mb-4">Add, edit, or remove products from your store.</p>
            <button className="bg-riza-brown text-white px-4 py-2 rounded hover:bg-opacity-90">
              Product Management
            </button>
          </div>
          
          <div className="bg-riza-beige p-6 rounded-lg shadow">
            <h2 className="font-medium text-xl mb-4">Manage Orders</h2>
            <p className="text-gray-600 mb-4">View and update the status of customer orders.</p>
            <button className="bg-riza-brown text-white px-4 py-2 rounded hover:bg-opacity-90">
              Order Management
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
