
import { useState, useEffect } from "react";
import { Product } from "@/contexts/CartContext";
import { sampleProducts } from "@/lib/firebase";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Use sample products instead of fetching from Firestore
        setProducts(sampleProducts as Product[]);
        setLoading(false);
      } catch (err) {
        console.error("Error loading products:", err);
        setError("Failed to load products. Please try again later.");
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
};

export const useProduct = (productId: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // Find product in sample products instead of Firestore
        const foundProduct = sampleProducts.find(p => p.id === productId);
        
        if (foundProduct) {
          setProduct(foundProduct as Product);
        } else {
          setError("Product not found");
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Failed to load product. Please try again later.");
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  return { product, loading, error };
};

export const useFeaturedProducts = (count: number = 4) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        // Filter featured products from sample products
        const featuredProducts = sampleProducts
          .filter(product => product.featured)
          .slice(0, count);
        
        setProducts(featuredProducts as Product[]);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching featured products:", err);
        setError("Failed to load featured products.");
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, [count]);

  return { products, loading, error };
};
