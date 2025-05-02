
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { useWishlist } from '@/contexts/WishlistContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, Trash, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import Footer from '@/components/shared/Footer';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  
  const handleRemoveFromWishlist = (productId: string) => {
    removeFromWishlist(productId);
  };
  
  const handleAddToCart = (product: any) => {
    addToCart(product, 1);
    toast.success('Added to cart');
  };
  
  const handleGoToProductDetail = (productId: string) => {
    navigate(`/product/${productId}`);
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-playfair text-riza-brown flex items-center">
            <Heart className="mr-2 h-6 w-6" />
            My Wishlist
          </h1>
          <Button 
            variant="ghost" 
            onClick={() => navigate('/shop')}
            className="flex items-center"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shop
          </Button>
        </div>
        
        {wishlist.length === 0 ? (
          <div className="text-center py-16 bg-riza-beige/30 rounded-lg">
            <Heart className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h2 className="text-xl font-medium text-gray-500">Your wishlist is empty</h2>
            <p className="text-gray-400 mb-6">Add items to your wishlist to keep track of products you love</p>
            <Button 
              onClick={() => navigate('/shop')}
              className="bg-riza-brown hover:bg-riza-brown/90"
            >
              Browse Products
            </Button>
          </div>
        ) : (
          <>
            <div className="flex justify-end mb-4">
              <Button 
                variant="outline" 
                onClick={clearWishlist}
                className="border-red-500 text-red-500 hover:bg-red-50"
              >
                <Trash className="mr-2 h-4 w-4" />
                Clear Wishlist
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.map(product => (
                <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div 
                    className="h-48 bg-gray-100 overflow-hidden cursor-pointer"
                    onClick={() => handleGoToProductDetail(product.id)}
                  >
                    <img
                      src={product.imageUrl || product.thumbnailUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-4">
                    <h3 
                      className="font-medium text-lg mb-1 cursor-pointer"
                      onClick={() => handleGoToProductDetail(product.id)}
                    >
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2 line-clamp-2">{product.description}</p>
                    
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-riza-brown font-semibold">
                        ₹{(product.price || product.basePrice).toFixed(2)}
                      </span>
                      
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveFromWishlist(product.id)}
                          className="border-red-500 text-red-500 hover:bg-red-50"
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(product)}
                          className="bg-riza-brown hover:bg-riza-brown/90"
                        >
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <Footer variant="simple" />
    </div>
  );
};

export default Wishlist;
