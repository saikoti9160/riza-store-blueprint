
import { motion } from "framer-motion";
import { Award, BadgeCheck, Circle, Medal } from "lucide-react";

const BrandValues = () => {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-playfair text-4xl text-riza-brown mb-16 text-center"
        >
          Why Choose RizaStore?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <BadgeCheck className="w-12 h-12 text-riza-brown" />,
              title: "Eco-Friendly",
              description: "Made from 100% sustainable rice husk materials"
            },
            {
              icon: <Award className="w-12 h-12 text-riza-brown" />,
              title: "Premium Quality",
              description: "Expertly crafted for durability and style"
            },
            {
              icon: <Medal className="w-12 h-12 text-riza-brown" />,
              title: "Unique Design",
              description: "Each piece tells a story of sustainability"
            },
            {
              icon: <Circle className="w-12 h-12 text-riza-brown" />,
              title: "Zero Waste",
              description: "Supporting circular economy practices"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center p-6 rounded-lg hover:bg-riza-beige/50 transition-colors"
            >
              <div className="mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-xl font-medium text-riza-brown mb-2">{item.title}</h3>
              <p className="text-riza-brown/70">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandValues;
