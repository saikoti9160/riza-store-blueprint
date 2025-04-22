import React from 'react';
import { Navbar } from '@/components/Navbar';
import { motion } from 'framer-motion';

const BrandPage = () => {
  const placeholderImages = [
    'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86', // Low angle photography of trees
    'https://images.unsplash.com/photo-1518495973542-4542c06a5843', // Sun light through green leaves
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb', // Body of water surrounded by trees
    'https://images.unsplash.com/photo-1501854140801-50d01698950b' // Bird's eye view of green mountains
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-riza-beige relative">
      <Navbar />
      
      {/* Background Images */}
      <div className="absolute inset-0 overflow-hidden opacity-10 z-0">
        <div className="grid grid-cols-2 md:grid-cols-4 h-full">
          {placeholderImages.map((image, index) => (
            <div 
              key={index} 
              className="bg-cover bg-center"
              style={{ 
                backgroundImage: `url(${image})`,
                filter: 'grayscale(100%) brightness(150%)'
              }}
            />
          ))}
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-playfair text-5xl md:text-6xl text-center text-riza-brown mb-16 leading-tight"
        >
          Crafting Eco-Friendly <br />
          <span className="text-riza-green">Elegance</span>
        </motion.h1>
        
        <div className="max-w-4xl mx-auto space-y-24">
          <motion.section 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            <div className="md:w-1/2">
              <h2 className="font-playfair text-3xl md:text-4xl text-riza-brown mb-6">
                Our Mission
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                At RizaStore, we're dedicated to creating sustainable, beautiful products that enhance
                your daily rituals while treading lightly on our planet. Our mission is to transform
                agricultural waste into elegant, functional pieces that bring joy to your home and
                contribute to environmental health.
              </p>
            </div>
            <div className="md:w-1/2 bg-white p-8 rounded-2xl shadow-lg">
              <img 
                src="https://placehold.co/600x400/riza-beige/white?text=Sustainable+Materials" 
                alt="Sustainable Materials"
                className="rounded-lg w-full"
              />
            </div>
          </motion.section>
          
          <motion.section 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row-reverse items-center gap-8"
          >
            <div className="md:w-1/2">
              <h2 className="font-playfair text-3xl md:text-4xl text-riza-brown mb-6">
                Why Rice Husk?
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg mb-4">
                Rice husk is an agricultural by-product that's often discarded or burned, creating
                pollution. By repurposing this material into our mugs, we're preventing waste and
                reducing our carbon footprint.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Each year, millions of tons of rice husks are generated globally. By using this
                abundant resource, we're creating a closed-loop system that benefits farmers, consumers,
                and the environment.
              </p>
            </div>
            <div className="md:w-1/2 bg-white p-8 rounded-2xl shadow-lg">
              <img 
                src="https://placehold.co/600x400/riza-green/white?text=Rice+Husk+Process" 
                alt="Rice Husk Process"
                className="rounded-lg w-full"
              />
            </div>
          </motion.section>
          
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-white p-12 rounded-2xl shadow-lg"
          >
            <h2 className="font-playfair text-3xl md:text-4xl text-riza-brown mb-8">
              Our Promise
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg max-w-2xl mx-auto">
              When you choose RizaStore, you're choosing more than just a mug—you're joining a
              movement toward more mindful consumption. We promise to continue innovating in
              sustainable materials, maintaining high-quality craftsmanship, and being transparent
              about our processes.
            </p>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default BrandPage;
