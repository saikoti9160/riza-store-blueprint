
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { useProduct } from '@/hooks/useProducts';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(productId || '');
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = async () => {
    if (product) {
      await addToCart(product, quantity);
      toast.success(`${product.name} added to cart!`);
    }
  };

  const handleBuyNow = async () => {
    if (product) {
      await addToCart(product, quantity);
      navigate('/checkout');
      // In future: Navigate to payment gateway with total amount
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">Loading product details...</div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center text-red-500">
            {error || "Product not found"}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="bg-riza-beige p-4 rounded-lg">
              <img 
                src={product.imageUrl || 'https://placehold.co/600x600?text=Product+Image'} 
                alt={product.name} 
                className="w-full h-auto object-cover rounded-md"
              />
            </div>
            
            {/* Product Info */}
            <div>
              <h1 className="font-playfair text-3xl text-riza-brown mb-2">{product.name}</h1>
              <p className="text-2xl font-medium mb-4">₹{product.price.toFixed(2)}</p>
              
              <div className="bg-riza-beige/30 p-4 rounded-lg mb-6">
                <p className="text-gray-700">{product.description}</p>
              </div>
              
              <div className="space-y-4 mb-6">
                {product.size && (
                  <div className="flex items-center">
                    <span className="font-medium w-24">Size:</span>
                    <span>{product.size}</span>
                  </div>
                )}
                
                {product.color && (
                  <div className="flex items-center">
                    <span className="font-medium w-24">Color:</span>
                    <span>{product.color}</span>
                  </div>
                )}
                
                <div className="flex items-center">
                  <span className="font-medium w-24">Quantity:</span>
                  <div className="flex items-center">
                    <button 
                      className="bg-gray-200 px-3 py-1 rounded-l"
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    >
                      -
                    </button>
                    <span className="bg-white px-4 py-1 border-t border-b">{quantity}</span>
                    <button 
                      className="bg-gray-200 px-3 py-1 rounded-r"
                      onClick={() => setQuantity(prev => prev + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-riza-brown text-white hover:bg-riza-brown/90 flex-1"
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </Button>
                <Button 
                  className="bg-green-600 text-white hover:bg-green-700 flex-1"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </Button>
              </div>
              
              <div className="mt-6 text-sm text-gray-600">
                <p>✓ Eco-friendly material</p>
                <p>✓ Available for delivery across India</p>
                <p>✓ 30-day money-back guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
