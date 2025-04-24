
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AdminRibbon = () => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-riza-brown text-white py-2 px-4 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <span className="font-medium">Admin Mode</span>
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-riza-brown/80"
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
