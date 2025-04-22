
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { ShoppingCart, Home, User, Bell } from "lucide-react";

export default function WelcomePage() {
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12 flex flex-col items-center">
        <h1 className="font-playfair text-4xl text-riza-brown mb-6 text-center animate-fade-in">
          Welcome, {currentUser?.email?.split("@")[0] || "User"}!
        </h1>
        <p className="text-lg text-riza-brown/80 mb-8 text-center max-w-lg animate-fade-in">
          Thank you for logging in. Ready to explore sustainable products, check your orders, or manage your cart?
        </p>
        <div className="flex flex-wrap gap-6 justify-center animate-fade-in">
          <Link to="/shop">
            <Button className="bg-riza-green/90 text-white hover:bg-riza-green">
              <ShoppingCart className="mr-2" /> Go to Shop
            </Button>
          </Link>
          <Link to="/profile">
            <Button variant="outline" className="text-riza-brown hover:bg-riza-brown/10">
              <User className="mr-2" /> Go to Profile
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline" className="text-riza-brown hover:bg-riza-brown/10">
              <Home className="mr-2" /> Home
            </Button>
          </Link>
        </div>
        <div className="mt-10 text-center text-gray-600">
          <span className="flex items-center gap-1 justify-center">
            <Bell className="h-4 w-4" /> Tip: Use the Shop page to explore products and add them to your cart!
          </span>
        </div>
      </div>
    </div>
  );
}
