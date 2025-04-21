
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export const Hero = () => {
  const { currentUser } = useAuth();

  return (
    <div className="relative bg-riza-beige">
      <div className="container mx-auto px-4 py-24 flex flex-col items-center text-center">
        {currentUser && (
          <p className="text-riza-brown/70 mb-2">
            Welcome back, {currentUser.displayName || currentUser.email?.split('@')[0] || 'Friend'}
          </p>
        )}
        <h1 className="font-playfair text-4xl md:text-6xl text-riza-brown mb-6">
          Sip Sustainably.
          <br />
          Live Beautifully.
        </h1>
        <p className="text-lg md:text-xl text-riza-brown/80 max-w-2xl mb-8">
          Discover our collection of premium, eco-friendly mugs crafted from rice husk.
          Each piece tells a story of sustainability and elegant design.
        </p>
        <Link to="/shop">
          <Button className="bg-riza-brown text-white hover:bg-riza-brown/90">
            Shop Now
          </Button>
        </Link>
      </div>
    </div>
  );
};
