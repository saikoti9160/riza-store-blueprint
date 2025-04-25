
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

const AdminRibbon = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  return (
    <div className="bg-gradient-to-r from-riza-brown to-riza-brown/90 text-white py-2 px-4 flex justify-between items-center w-full z-50 shadow-md">
      <div className="flex items-center space-x-2">
        <span className="font-medium">Admin Mode</span>
      </div>
      <div className="flex items-center space-x-2">
        {currentUser && (
          <div className="hidden md:flex items-center mr-4">
            <span className="text-sm text-white/80 mr-2">
              Logged in as: {currentUser.email}
            </span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/10"
          onClick={() => navigate('/')}
        >
          <Home className="h-4 w-4 mr-1" />
          Back to Site
        </Button>
      </div>
    </div>
  );
};

export default AdminRibbon;
