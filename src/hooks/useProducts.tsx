
import { useState, useEffect } from "react";
import { collection, getDocs, doc, getDoc, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Product } from "@/types";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsRef = collection(db, "products");
        const productsSnap = await getDocs(productsRef);
        const productsData = productsSnap.docs.map(doc => {
          const data = doc.data();
          // Ensure all required fields have values
          return {
            id: doc.id,
            name: data.name || 'Unnamed Product',
            description: data.description || '',
            category: data.category || 'clothing',
            basePrice: data.basePrice || 0,
            thumbnailUrl: data.thumbnailUrl || '',
            featured: data.featured || false,
            createdAt: data.createdAt || new Date().toISOString(),
            variants: data.variants || [],
            price: data.price || data.basePrice || 0,
            imageUrl: data.imageUrl || data.thumbnailUrl || '',
            ...data
          };
        }) as Product[];
        
        setProducts(productsData);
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
        const productRef = doc(db, "products", productId);
        const productSnap = await getDoc(productRef);
        
        if (productSnap.exists()) {
          const data = productSnap.data();
          // Ensure all required fields have values
          setProduct({
            id: productSnap.id,
            name: data.name || 'Unnamed Product',
            description: data.description || '',
            category: data.category || 'clothing',
            basePrice: data.basePrice || 0,
            thumbnailUrl: data.thumbnailUrl || '',
            featured: data.featured || false,
            createdAt: data.createdAt || new Date().toISOString(),
            variants: data.variants || [],
            price: data.price || data.basePrice || 0,
            imageUrl: data.imageUrl || data.thumbnailUrl || '',
            ...data
          } as Product);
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
        const productsRef = collection(db, "products");
        const featuredQuery = query(productsRef, where("featured", "==", true));
        const productsSnap = await getDocs(featuredQuery);
        const productsData = productsSnap.docs
          .map(doc => {
            const data = doc.data();
            // Ensure all required fields have values
            return {
              id: doc.id,
              name: data.name || 'Unnamed Product',
              description: data.description || '',
              category: data.category || 'clothing',
              basePrice: data.basePrice || 0,
              thumbnailUrl: data.thumbnailUrl || '',
              featured: data.featured || false,
              createdAt: data.createdAt || new Date().toISOString(),
              variants: data.variants || [],
              price: data.price || data.basePrice || 0,
              imageUrl: data.imageUrl || data.thumbnailUrl || '',
              ...data
            };
          }) as Product[];
        
        setProducts(productsData.slice(0, count));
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
