
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { useProduct } from '@/hooks/useProducts';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { toast } from 'sonner';
import { ArrowLeft, Heart } from 'lucide-react';
import { ProductVariant } from '@/types';
import ProductReviews from '@/components/product/ProductReviews';
import Footer from '@/components/shared/Footer';

const ProductDetail = () => {
  const { productId } = useParams<{ productId: string }>();
  const { product, loading, error } = useProduct(productId || '');
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [currentImageUrl, setCurrentImageUrl] = useState<string>('');
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Handle initial variant selection and image
  useEffect(() => {
    if (product) {
      setCurrentImageUrl(product.imageUrl || product.thumbnailUrl);
      
      // Select first variant if available
      if (product.variants && product.variants.length > 0) {
        const firstVariant = product.variants[0];
        setSelectedVariant(firstVariant);
        setSelectedColor(firstVariant.color || '');
        setSelectedSize(firstVariant.size || '');
        
        // Use variant image if available
        if (firstVariant.imageUrl) {
          setCurrentImageUrl(firstVariant.imageUrl);
        }
      }
    }
  }, [product]);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setQuantity(parseInt(e.target.value));
  };

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    
    // Find matching variant with this color and current size if possible
    const matchingVariant = product?.variants.find(v => 
      v.color === color && (selectedSize ? v.size === selectedSize : true)
    );
    
    if (matchingVariant) {
      setSelectedVariant(matchingVariant);
      setSelectedSize(matchingVariant.size);
      
      // Update image if variant has one
      if (matchingVariant.imageUrl) {
        setCurrentImageUrl(matchingVariant.imageUrl);
      }
    }
  };

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
    
    // Find matching variant with this size and current color if possible
    const matchingVariant = product?.variants.find(v => 
      v.size === size && (selectedColor ? v.color === selectedColor : true)
    );
    
    if (matchingVariant) {
      setSelectedVariant(matchingVariant);
      setSelectedColor(matchingVariant.color);
      
      // Update image if variant has one
      if (matchingVariant.imageUrl) {
        setCurrentImageUrl(matchingVariant.imageUrl);
      }
    }
  };

  const handleBuyNow = async () => {
    if (!product) return;
    
    // Calculate the final price with variant additional price if selected
    const variantPrice = selectedVariant?.additionalPrice || 0;
    const finalPrice = (product.basePrice || 0) + variantPrice;
    
    const cartProduct = {
      ...product,
      imageUrl: currentImageUrl || product.thumbnailUrl,
      price: finalPrice,
      selectedVariant: selectedVariant ? {
        color: selectedVariant.color,
        size: selectedVariant.size
      } : null
    };
    
    // First add to cart then redirect to checkout
    await addToCart(cartProduct, quantity);
    navigate('/checkout');
  };

  const handleAddToCart = async () => {
    if (!product) return;
    
    // Calculate the final price with variant additional price if selected
    const variantPrice = selectedVariant?.additionalPrice || 0;
    const finalPrice = (product.basePrice || 0) + variantPrice;
    
    const cartProduct = {
      ...product,
      imageUrl: currentImageUrl || product.thumbnailUrl,
      price: finalPrice,
      selectedVariant: selectedVariant ? {
        color: selectedVariant.color,
        size: selectedVariant.size
      } : null
    };
    
    // Add to cart using CartContext
    await addToCart(cartProduct, quantity);
  };

  const toggleWishlist = () => {
    if (!product) return;
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      // Calculate the final price with variant additional price if selected
      const variantPrice = selectedVariant?.additionalPrice || 0;
      const finalPrice = (product.basePrice || 0) + variantPrice;
      
      const wishlistProduct = {
        ...product,
        imageUrl: currentImageUrl || product.thumbnailUrl,
        price: finalPrice
      };
      
      addToWishlist(wishlistProduct);
    }
  };

  // Extract unique colors and sizes from variants
  const uniqueColors = product?.variants 
    ? Array.from(new Set(product.variants.map(v => v.color)))
    : [];

  const uniqueSizes = product?.variants && selectedColor
    ? Array.from(new Set(product.variants.filter(v => v.color === selectedColor).map(v => v.size)))
    : [];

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

  const isOutOfStock = selectedVariant ? selectedVariant.stock <= 0 : true;
  const finalPrice = selectedVariant 
    ? (product.basePrice || 0) + (selectedVariant.additionalPrice || 0) 
    : (product.price || product.basePrice || 0);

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
                src={currentImageUrl || product?.thumbnailUrl || "https://placehold.co/600x600?text=No+Image"}
                alt={product?.name}
                className="max-w-full max-h-96 object-contain"
              />
            </div>
            
            {/* Product Details */}
            <div>
              <div className="flex justify-between items-start mb-2">
                <h1 className="font-playfair text-3xl text-riza-brown">{product?.name}</h1>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleWishlist}
                  className={isInWishlist(product.id) ? "text-red-500 hover:text-red-700" : "text-gray-400 hover:text-red-500"}
                >
                  <Heart className={`h-6 w-6 ${isInWishlist(product.id) ? "fill-red-500" : ""}`} />
                </Button>
              </div>
              
              <p className="text-2xl font-medium mb-4">₹{finalPrice.toFixed(2)}</p>
              
              <div className="bg-riza-beige p-6 rounded-lg mb-6">
                <h2 className="font-medium text-lg mb-2">Product Details</h2>
                <p className="text-gray-700 mb-4">{product?.description}</p>
                
                {product.variants && product.variants.length > 0 && (
                  <div className="space-y-4">
                    {/* Color Selection */}
                    {uniqueColors.length > 0 && (
                      <div>
                        <h3 className="font-medium mb-2">Color:</h3>
                        <div className="flex flex-wrap gap-2">
                          {uniqueColors.map((color) => (
                            <button
                              key={color}
                              onClick={() => handleColorChange(color)}
                              className={`px-3 py-1 border rounded-full ${
                                selectedColor === color 
                                  ? 'border-riza-brown bg-riza-brown/10 text-riza-brown' 
                                  : 'border-gray-300 hover:border-gray-400'
                              }`}
                            >
                              {color}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Size Selection */}
                    {uniqueSizes.length > 0 && (
                      <div>
                        <h3 className="font-medium mb-2">Size:</h3>
                        <div className="flex flex-wrap gap-2">
                          {uniqueSizes.map((size) => (
                            <button
                              key={size}
                              onClick={() => handleSizeChange(size)}
                              className={`px-3 py-1 border rounded-full ${
                                selectedSize === size 
                                  ? 'border-riza-brown bg-riza-brown/10 text-riza-brown' 
                                  : 'border-gray-300 hover:border-gray-400'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="space-y-6">
                {/* Stock Info */}
                {selectedVariant && (
                  <p className={`font-medium ${selectedVariant.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {selectedVariant.stock > 0 
                      ? `In Stock (${selectedVariant.stock} available)` 
                      : 'Out of Stock'}
                  </p>
                )}

                <div className="flex items-center space-x-4">
                  <label htmlFor="quantity" className="font-medium">
                    Quantity:
                  </label>
                  <select
                    id="quantity"
                    value={quantity}
                    onChange={handleQuantityChange}
                    className="border rounded p-2 bg-white"
                    disabled={isOutOfStock}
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
                    disabled={isOutOfStock}
                    className="bg-riza-brown text-white hover:bg-riza-brown/90 flex-1 disabled:opacity-50"
                  >
                    Buy Now
                  </Button>
                  
                  <Button
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    variant="outline"
                    className="border-riza-brown text-riza-brown hover:bg-riza-brown/10 flex-1 disabled:opacity-50"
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
          
          {/* Product Reviews Section */}
          <div className="mt-16">
            <ProductReviews productId={product.id} />
          </div>
        </div>
      </div>
      <Footer variant="simple" />
    </div>
  );
};

export default ProductDetail;
