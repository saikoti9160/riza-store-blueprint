
import React from 'react';
import { Navbar } from '@/components/Navbar';

const BrandPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-playfair text-4xl md:text-5xl text-center text-riza-brown mb-12">
          Our Brand Story
        </h1>
        
        <div className="max-w-4xl mx-auto space-y-12">
          <section>
            <h2 className="font-playfair text-2xl md:text-3xl text-riza-brown mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed">
              At RizaStore, we're dedicated to creating sustainable, beautiful products that enhance
              your daily rituals while treading lightly on our planet. Our mission is to transform
              agricultural waste into elegant, functional pieces that bring joy to your home and
              contribute to environmental health.
            </p>
          </section>
          
          <section>
            <h2 className="font-playfair text-2xl md:text-3xl text-riza-brown mb-4">
              Why Rice Husk?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Rice husk is an agricultural by-product that's often discarded or burned, creating
              pollution. By repurposing this material into our mugs, we're preventing waste and
              reducing our carbon footprint. Rice husk is naturally durable, heat-resistant, and
              biodegradable—making it the perfect material for our eco-conscious products.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Each year, millions of tons of rice husks are generated globally. By using this
              abundant resource, we're creating a closed-loop system that benefits farmers, consumers,
              and the environment.
            </p>
          </section>
          
          <section>
            <h2 className="font-playfair text-2xl md:text-3xl text-riza-brown mb-4">
              Sustainable Craftsmanship
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Every mug in our collection is thoughtfully designed and crafted by skilled artisans.
              We prioritize fair labor practices and work closely with local communities to preserve
              traditional crafting techniques while incorporating modern, sustainable materials. The
              result is a product that's not only beautiful and functional but also tells a story of
              environmental stewardship and social responsibility.
            </p>
          </section>
          
          <section>
            <h2 className="font-playfair text-2xl md:text-3xl text-riza-brown mb-4">
              Our Promise
            </h2>
            <p className="text-gray-700 leading-relaxed">
              When you choose RizaStore, you're choosing more than just a mug—you're joining a
              movement toward more mindful consumption. We promise to continue innovating in
              sustainable materials, maintaining high-quality craftsmanship, and being transparent
              about our processes. Together, we can make a difference, one sip at a time.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default BrandPage;
