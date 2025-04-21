
import React from 'react';
import { Navbar } from '@/components/Navbar';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-playfair text-4xl md:text-5xl text-center text-riza-brown mb-12">
            About RizaStore
          </h1>
          
          <div className="space-y-8">
            <section>
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Who We Are
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                RizaStore was founded in 2022 with a simple vision: to create beautiful, everyday
                objects that don't harm our planet. We're a small team of designers, artisans, and
                environmentalists who believe that sustainability doesn't have to come at the cost of
                style or functionality.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our founder, Jane Doe, discovered the potential of rice husk material during her travels
                across Southeast Asia. Inspired by traditional crafting methods and innovative uses of
                agricultural by-products, she returned home determined to create a product line that
                would showcase the beauty and versatility of this sustainable material.
              </p>
            </section>
            
            <section>
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                What We Do
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We design and produce eco-friendly mugs and drinkware made primarily from rice husk,
                a by-product of rice processing that would otherwise be discarded. Our products are
                durable, biodegradable, and beautiful—offering a sustainable alternative to plastic
                or conventional ceramic options. Each piece is designed with both aesthetics and
                functionality in mind, creating products that you'll be proud to display and use daily.
              </p>
            </section>
            
            <section>
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Our Values
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li><span className="font-medium">Sustainability</span> - We're committed to environmentally responsible practices throughout our supply chain.</li>
                <li><span className="font-medium">Quality</span> - We never compromise on the durability and functionality of our products.</li>
                <li><span className="font-medium">Beauty</span> - We believe sustainable products should also be aesthetically pleasing.</li>
                <li><span className="font-medium">Transparency</span> - We're open about our materials, processes, and pricing.</li>
                <li><span className="font-medium">Community</span> - We support the communities where our materials are sourced and our products are made.</li>
              </ul>
            </section>
            
            <section>
              <h2 className="font-playfair text-2xl text-riza-brown mb-4">
                Join Our Journey
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We're just getting started on our mission to make sustainable living beautiful and
                accessible. We invite you to join us on this journey—whether by choosing our products
                for your home, spreading the word about sustainable alternatives, or sharing your
                feedback to help us improve. Together, we can make everyday choices that add up to
                meaningful change for our planet.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
