
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const navLinks = [
  { to: "/shop", text: "Shop" },
  { to: "/brand", text: "Our Brand" },
  { to: "/about", text: "About" },
  { to: "/contact", text: "Contact" },
];

export const DesktopNav = () => (
  <div className="hidden md:flex items-center space-x-8">
    <motion.div 
      className="flex space-x-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      {navLinks.map((link, index) => (
        <Link
          key={link.to}
          to={link.to}
          className="relative text-riza-brown hover:text-riza-green transition-colors duration-300 group"
        >
          {link.text}
          <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-riza-green to-riza-brown transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
        </Link>
      ))}
    </motion.div>
  </div>
);
