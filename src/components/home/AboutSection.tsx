
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const AboutSection = () => {
  return (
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
  );
};

export default AboutSection;
