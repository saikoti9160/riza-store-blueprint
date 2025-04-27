
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const firstVariantWithImage = product.variants?.find(v => v.imageUrl);
    
    const cartProduct = {
      ...product,
      imageUrl: product.imageUrl || firstVariantWithImage?.imageUrl || product.thumbnailUrl, 
      price: product.price || product.basePrice
    };
    addToCart(cartProduct, 1);
  };
  
  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };
  
  // Find the first variant that has stock available, if any
  const firstInStockVariant = product.variants?.find(v => v.stock > 0);
  const isOutOfStock = !firstInStockVariant && product.variants && product.variants.length > 0;
  
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg cursor-pointer"
      onClick={handleClick}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="h-64 bg-gray-100 relative overflow-hidden">
          <img
            src={product.imageUrl || product.thumbnailUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                Out of Stock
              </span>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-medium text-lg mb-1 line-clamp-1">{product.name}</h3>
          <p className="text-sm text-gray-500 mb-2 line-clamp-2">{product.description}</p>
          
          <div className="flex justify-between items-center">
            <span className="text-riza-brown font-semibold">₹{(product.price || product.basePrice).toFixed(2)}</span>
            
            <Button
              size="sm"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="bg-riza-brown hover:bg-riza-brown/90"
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
