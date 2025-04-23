
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useFeaturedProducts } from "@/hooks/useProducts";

const Index = () => {
  const { products: featuredProducts, loading, error } = useFeaturedProducts(4);
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      
      {/* Featured Products Section */}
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
      
      {/* About Section */}
      <div className="bg-gradient-to-b from-riza-beige to-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-playfair text-4xl text-riza-brown mb-8">Our Story</h2>
            <p className="text-lg text-riza-brown/80 mb-12 leading-relaxed">
              At RizaStore, we believe in the power of sustainable living. Our journey began with a simple idea:
              to transform agricultural waste into beautiful, functional products for everyday use.
              Each mug in our collection is crafted with care from rice husk, a by-product of rice production
              that would otherwise be discarded.
            </p>
            <Link to="/brand">
              <Button 
                variant="outline" 
                className="border-2 border-riza-brown text-riza-brown hover:bg-riza-brown/10 px-8 py-6 text-lg rounded-full"
              >
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-riza-brown text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-medium mb-4">RizaStore</h3>
              <p className="text-white/80">
                Premium eco-friendly mugs made from rice husk.
                Sip sustainably, live beautifully.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/shop" className="text-white/80 hover:text-white">Shop</Link></li>
                <li><Link to="/brand" className="text-white/80 hover:text-white">Our Brand</Link></li>
                <li><Link to="/about" className="text-white/80 hover:text-white">About Us</Link></li>
                <li><Link to="/contact" className="text-white/80 hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-4">Contact Us</h3>
              <address className="not-italic text-white/80">
                <p>Email: info@rizastore.com</p>
                <p>Phone: +1 (555) 123-4567</p>
              </address>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; {new Date().getFullYear()} RizaStore. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
