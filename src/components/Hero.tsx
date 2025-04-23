
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export const Hero = () => {
  const { currentUser } = useAuth();

  return (
    <div className="relative bg-gradient-to-b from-riza-beige to-white">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      <div className="container mx-auto px-4 py-32 flex flex-col items-center text-center relative">
        {currentUser && (
          <p className="text-riza-brown/70 mb-2 animate-fade-in">
            Welcome back, {currentUser.displayName || currentUser.email?.split('@')[0] || 'Friend'}
          </p>
        )}
        <h1 className="font-playfair text-5xl md:text-7xl text-riza-brown mb-8 animate-fade-in">
          <span className="block mb-2">Sip Sustainably.</span>
          <span className="block bg-gradient-to-r from-riza-brown via-riza-brown/80 to-riza-brown/60 bg-clip-text text-transparent">
            Live Beautifully.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-riza-brown/80 max-w-2xl mb-12 leading-relaxed animate-fade-in">
          Discover our collection of premium, eco-friendly mugs crafted from rice husk.
          Each piece tells a story of sustainability and elegant design.
        </p>
        <Link to="/shop">
          <Button 
            className="bg-riza-brown text-white hover:bg-riza-brown/90 px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in"
          >
            Shop Now
          </Button>
        </Link>
        
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
      </div>
    </div>
  );
};
