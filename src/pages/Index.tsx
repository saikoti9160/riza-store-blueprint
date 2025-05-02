
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandValues from "@/components/home/BrandValues";
import ImpactSection from "@/components/home/ImpactSection";
import ProcessSection from "@/components/home/ProcessSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import AboutSection from "@/components/home/AboutSection";
import Footer from "@/components/shared/Footer";

const Index = () => {
  const { products: featuredProducts, loading, error } = useFeaturedProducts(4);
  
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      
      {/* Featured Products Section */}
      <FeaturedProducts />
      
      {/* Brand Values Section */}
      <BrandValues />
      
      {/* Impact Section */}
      <ImpactSection />
      
      {/* Process Section */}
      <ProcessSection />
      
      {/* Newsletter Section */}
      <NewsletterSection />
      
      {/* About Section */}
      <AboutSection />
      
      {/* Footer */}
      <Footer variant="simple" />
    </div>
  );
};

export default Index;
