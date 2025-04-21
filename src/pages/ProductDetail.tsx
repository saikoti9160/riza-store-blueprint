
import React from 'react';
import { useParams } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';

const ProductDetail = () => {
  const { productId } = useParams();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-playfair text-3xl text-riza-brown mb-6">
            Product Details - ID: {productId}
          </h1>
          <p className="text-gray-600">
            This page will show detailed information about the selected product.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
