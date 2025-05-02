
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useFeaturedProducts } from "@/hooks/useProducts";

const FeaturedProducts = () => {
  const { products: featuredProducts, loading, error } = useFeaturedProducts(4);
  
  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="font-playfair text-4xl text-riza-brown mb-12 text-center">
        Featured Products
      </h2>
      
      {loading ? (
        <div className="text-center py-8">Loading featured products...</div>
      ) : error ? (
        <div className="text-center py-8 text-red-500">{error}</div>
      ) : featuredProducts.length === 0 ? (
        <div className="text-center py-8">No featured products available.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id}>
              <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
                  <img
                    src={product.imageUrl || 'https://placehold.co/400x400?text=Product+Image'}
                    alt={product.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium text-lg mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {product.description}
                  </p>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between items-center">
                  <span className="font-medium">₹{product.price.toFixed(2)}</span>
                  <Button variant="ghost" className="text-riza-brown group-hover:bg-riza-brown/10">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}
      
      <div className="text-center mt-16">
        <Link to="/shop">
          <Button className="bg-riza-brown text-white hover:bg-riza-brown/90 px-8 py-6 text-lg rounded-full">
            View All Products
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedProducts;
