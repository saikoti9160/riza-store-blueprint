
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";

export const Hero = () => {
  const { currentUser } = useAuth();

  return (
    <div className="relative gradient-hero">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      <div className="container mx-auto px-4 py-32 flex flex-col items-center text-center relative">
        {currentUser && (
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-riza-brown/70 mb-2"
          >
            Welcome back, {currentUser.displayName || currentUser.email?.split('@')[0] || 'Friend'}
          </motion.p>
        )}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-playfair text-5xl md:text-7xl text-riza-brown mb-8"
        >
          <span className="block mb-2">Sip Sustainably.</span>
          <span className="block gradient-text">
            Live Beautifully.
          </span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-riza-brown/80 max-w-2xl mb-12 leading-relaxed"
        >
          Discover our collection of premium, eco-friendly mugs crafted from rice husk.
          Each piece tells a story of sustainability and elegant design.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link to="/shop">
            <Button 
              className="gradient-button text-white px-8 py-6 text-lg rounded-full shadow-soft hover:shadow-xl transition-all duration-300"
            >
              Shop Now
            </Button>
          </Link>
        </motion.div>
        
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
      </div>
    </div>
  );
};
