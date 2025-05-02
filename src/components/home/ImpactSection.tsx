
import { motion } from "framer-motion";

const ImpactSection = () => {
  return (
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
  );
};

export default ImpactSection;
