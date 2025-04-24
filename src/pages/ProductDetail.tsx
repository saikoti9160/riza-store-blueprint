
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { useProduct } from '@/hooks/useProducts';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

const ProductDetail = () => {
  const { productId } = useParams<{ productId: string }>();
  const { product, loading, error } = useProduct(productId || '');
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { addToCart } = useCart();

  const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setQuantity(parseInt(e.target.value));
  };

  const handleBuyNow = async () => {
    if (!product) return;
    
    const cartProduct = {
      ...product,
      imageUrl: product.imageUrl || product.thumbnailUrl, // Ensure imageUrl is always set
      price: product.price || product.basePrice
    };
    
    // First add to cart then redirect to checkout
    await addToCart(cartProduct, quantity);
    navigate('/checkout');
  };

  const handleAddToCart = async () => {
    if (!product) return;
    
    const cartProduct = {
      ...product,
      imageUrl: product.imageUrl || product.thumbnailUrl, // Ensure imageUrl is always set
      price: product.price || product.basePrice
    };
    
    // Add to cart using CartContext
    await addToCart(cartProduct, quantity);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 pt-20 py-12 text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-6"></div>
            <div className="h-64 bg-gray-200 rounded mb-6 max-w-md mx-auto"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4 mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 pt-20 py-12 text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-4">Product not found</h1>
          <p className="text-gray-600 mb-6">{error || "The product you're looking for is not available."}</p>
          <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 pt-20 py-12">
        <div className="max-w-6xl mx-auto">
          <Button 
            variant="ghost" 
            className="mb-6 hover:bg-riza-brown/10"
            onClick={() => navigate('/shop')}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="bg-riza-beige/30 rounded-lg flex items-center justify-center p-8">
              <img
                src={product?.imageUrl || product?.thumbnailUrl || "https://placehold.co/600x600?text=No+Image"}
                alt={product?.name}
                className="max-w-full max-h-96 object-contain"
              />
            </div>
            
            {/* Product Details */}
            <div>
              <h1 className="font-playfair text-3xl text-riza-brown mb-4">{product?.name}</h1>
              
              <p className="text-2xl font-medium mb-4">₹{((product?.price || product?.basePrice) || 0).toFixed(2)}</p>
              
              <div className="bg-riza-beige p-6 rounded-lg mb-6">
                <h2 className="font-medium text-lg mb-2">Product Details</h2>
                <p className="text-gray-700 mb-4">{product?.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {product?.color && (
                    <div>
                      <span className="font-medium">Color:</span> {product.color}
                    </div>
                  )}
                  
                  {product?.size && (
                    <div>
                      <span className="font-medium">Size:</span> {product.size}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <label htmlFor="quantity" className="font-medium">
                    Quantity:
                  </label>
                  <select
                    id="quantity"
                    value={quantity}
                    onChange={handleQuantityChange}
                    className="border rounded p-2 bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={handleBuyNow}
                    className="bg-riza-brown text-white hover:bg-riza-brown/90 flex-1"
                  >
                    Buy Now
                  </Button>
                  
                  <Button
                    onClick={handleAddToCart}
                    variant="outline"
                    className="border-riza-brown text-riza-brown hover:bg-riza-brown/10 flex-1"
                  >
                    Add to Cart
                  </Button>
                </div>
                
                <div className="pt-6 border-t text-sm text-gray-500">
                  <p className="flex items-center mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 mr-2 text-green-600">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Made from sustainable rice husk material
                  </p>
                  <p className="flex items-center mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 mr-2 text-green-600">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    100% biodegradable and eco-friendly
                  </p>
                  <p className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5 mr-2 text-green-600">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Free shipping on orders over ₹999
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
