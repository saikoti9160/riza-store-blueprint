
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const NewsletterSection = () => {
  const handleOrderNow = () => {
    toast.success("Thank you for your interest! We'll be in touch soon.");
  };

  return (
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
  );
};

export default NewsletterSection;
