
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';

const Profile = () => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/signin" replace />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto bg-riza-beige p-8 rounded-lg shadow-md">
          <h1 className="font-playfair text-3xl text-riza-brown mb-6">Your Profile</h1>
          
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-medium">Email</h2>
              <p className="text-gray-600">{currentUser.email}</p>
            </div>
            
            {currentUser.displayName && (
              <div>
                <h2 className="text-lg font-medium">Name</h2>
                <p className="text-gray-600">{currentUser.displayName}</p>
              </div>
            )}
            
            <div>
              <h2 className="text-lg font-medium">Account Created</h2>
              <p className="text-gray-600">
                {currentUser.metadata.creationTime ? 
                  new Date(currentUser.metadata.creationTime).toLocaleDateString() : 
                  'Not available'}
              </p>
            </div>
          </div>
          
          <div className="mt-8">
            <h2 className="text-lg font-medium mb-4">Order History</h2>
            <p className="text-gray-600">Your order history will appear here.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
