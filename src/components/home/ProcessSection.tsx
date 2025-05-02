
import { motion } from "framer-motion";

const ProcessSection = () => {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-playfair text-4xl text-riza-brown mb-16 text-center"
        >
          Our Sustainable Process
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Collection",
              description: "We gather rice husks from local farmers"
            },
            {
              step: "02",
              title: "Transformation",
              description: "Converting waste into eco-friendly material"
            },
            {
              step: "03",
              title: "Creation",
              description: "Crafting beautiful, sustainable mugs"
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative p-8 rounded-lg bg-gradient-to-b from-riza-beige to-white"
            >
              <span className="text-6xl font-bold text-riza-brown/10 absolute top-4 right-4">
                {item.step}
              </span>
              <h3 className="text-xl font-medium text-riza-brown mb-4">{item.title}</h3>
              <p className="text-riza-brown/70">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
