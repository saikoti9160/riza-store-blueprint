
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useFeaturedProducts } from "@/hooks/useProducts";
import { Award, BadgeCheck, Circle, Medal } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const Index = () => {
  const { products: featuredProducts, loading, error } = useFeaturedProducts(4);
  
  const handleOrderNow = () => {
    toast.success("Thank you for your interest! We'll be in touch soon.");
  };
  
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
      
      {/* Brand Values Section */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-playfair text-4xl text-riza-brown mb-16 text-center"
          >
            Why Choose RizaStore?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <BadgeCheck className="w-12 h-12 text-riza-brown" />,
                title: "Eco-Friendly",
                description: "Made from 100% sustainable rice husk materials"
              },
              {
                icon: <Award className="w-12 h-12 text-riza-brown" />,
                title: "Premium Quality",
                description: "Expertly crafted for durability and style"
              },
              {
                icon: <Medal className="w-12 h-12 text-riza-brown" />,
                title: "Unique Design",
                description: "Each piece tells a story of sustainability"
              },
              {
                icon: <Circle className="w-12 h-12 text-riza-brown" />,
                title: "Zero Waste",
                description: "Supporting circular economy practices"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center p-6 rounded-lg hover:bg-riza-beige/50 transition-colors"
              >
                <div className="mb-4 flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-medium text-riza-brown mb-2">{item.title}</h3>
                <p className="text-riza-brown/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Impact Section */}
      <section className="bg-gradient-to-b from-white to-riza-beige py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="font-playfair text-4xl text-riza-brown mb-6">
                Making a Difference, <br />One Mug at a Time
              </h2>
              <p className="text-lg text-riza-brown/80 leading-relaxed">
                Every RizaStore mug represents our commitment to sustainability. By choosing
                our products, you're helping reduce agricultural waste and supporting
                eco-friendly manufacturing practices.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <h3 className="text-3xl font-bold text-riza-brown mb-2">10,000+</h3>
                  <p className="text-riza-brown/70">Rice Husks Recycled</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-riza-brown mb-2">5,000+</h3>
                  <p className="text-riza-brown/70">Happy Customers</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-full bg-riza-brown/10 p-8">
                <img
                  src="https://placehold.co/600x600?text=Sustainable+Impact"
                  alt="Sustainable Impact"
                  className="rounded-full object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-lg shadow-xl">
                <p className="text-riza-brown font-medium">
                  "Transforming waste into wonderful products"
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-playfair text-4xl text-riza-brown mb-16 text-center"
          >
            Our Sustainable Process
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Collection",
                description: "We gather rice husks from local farmers"
              },
              {
                step: "02",
                title: "Transformation",
                description: "Converting waste into eco-friendly material"
              },
              {
                step: "03",
                title: "Creation",
                description: "Crafting beautiful, sustainable mugs"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative p-8 rounded-lg bg-gradient-to-b from-riza-beige to-white"
              >
                <span className="text-6xl font-bold text-riza-brown/10 absolute top-4 right-4">
                  {item.step}
                </span>
                <h3 className="text-xl font-medium text-riza-brown mb-4">{item.title}</h3>
                <p className="text-riza-brown/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="bg-riza-brown py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="font-playfair text-4xl text-white mb-6">
              Join Our Sustainable Journey
            </h2>
            <p className="text-white/80 mb-8">
              Subscribe to our newsletter and be the first to know about new products,
              special offers, and sustainability tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 rounded-full bg-white/10 text-white placeholder:text-white/60 border border-white/20 focus:outline-none focus:border-white/40"
              />
              <Button 
                className="bg-white text-riza-brown hover:bg-white/90 px-8 rounded-full"
                onClick={handleOrderNow}
              >
                Order Now
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      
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
