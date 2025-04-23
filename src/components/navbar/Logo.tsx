
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export const Logo = () => (
  <Link 
    to="/" 
    className="font-playfair text-2xl text-riza-brown hover:text-riza-green transition-colors duration-300"
  >
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="bg-gradient-to-r from-riza-brown to-riza-green bg-clip-text text-transparent"
    >
      RizaStore
    </motion.span>
  </Link>
);
