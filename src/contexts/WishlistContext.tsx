
import React, { createContext, useState, useContext, useEffect } from 'react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from './AuthContext';
import { Product } from '@/types';
import { toast } from 'sonner';

interface WishlistContextType {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  addToWishlist: () => {},
  removeFromWishlist: () => {},
  isInWishlist: () => false,
  clearWishlist: () => {},
});

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const { currentUser } = useAuth();
  
  useEffect(() => {
    const fetchWishlist = async () => {
      if (!currentUser) {
        const storedWishlist = localStorage.getItem('wishlist');
        if (storedWishlist) {
          setWishlist(JSON.parse(storedWishlist));
        }
        return;
      }

      try {
        const wishlistDoc = await getDoc(doc(db, 'users', currentUser.uid, 'wishlist', 'items'));
        if (wishlistDoc.exists()) {
          const wishlistData = wishlistDoc.data();
          setWishlist(wishlistData.products || []);
        } else {
          // If no wishlist document exists yet, use local storage if available
          const storedWishlist = localStorage.getItem('wishlist');
          if (storedWishlist) {
            const parsedWishlist = JSON.parse(storedWishlist);
            setWishlist(parsedWishlist);
            // Save local wishlist to Firebase
            await setDoc(doc(db, 'users', currentUser.uid, 'wishlist', 'items'), {
              products: parsedWishlist
            });
          }
        }
      } catch (error) {
        console.error('Error fetching wishlist:', error);
        toast.error('Failed to load wishlist');
      }
    };

    fetchWishlist();
  }, [currentUser]);

  // Save wishlist to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    // If user is logged in, also save to Firestore
    const saveToFirestore = async () => {
      if (currentUser) {
        try {
          await setDoc(doc(db, 'users', currentUser.uid, 'wishlist', 'items'), {
            products: wishlist
          });
        } catch (error) {
          console.error('Error saving wishlist to Firestore:', error);
        }
      }
    };
    
    saveToFirestore();
  }, [wishlist, currentUser]);
  
  const addToWishlist = (product: Product) => {
    if (!isInWishlist(product.id)) {
      const updatedWishlist = [...wishlist, product];
      setWishlist(updatedWishlist);
      toast.success('Added to wishlist');
    } else {
      toast.info('Already in wishlist');
    }
  };
  
  const removeFromWishlist = (productId: string) => {
    const updatedWishlist = wishlist.filter(item => item.id !== productId);
    setWishlist(updatedWishlist);
    toast.success('Removed from wishlist');
  };
  
  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.id === productId);
  };
  
  const clearWishlist = () => {
    setWishlist([]);
    toast.success('Wishlist cleared');
  };
  
  const value = {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
  };
  
  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};
