
import React, { createContext, useContext, useEffect, useState } from "react";
import { collection, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "./AuthContext";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  size?: string;
  color?: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { currentUser } = useAuth();

  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Load cart from Firestore when user changes
  useEffect(() => {
    const fetchCart = async () => {
      if (currentUser) {
        const cartDocRef = doc(db, "carts", currentUser.uid);
        const cartDoc = await getDoc(cartDocRef);
        
        if (cartDoc.exists()) {
          setCart(cartDoc.data().items || []);
        } else {
          // Create empty cart if it doesn't exist
          await setDoc(cartDocRef, { items: [] });
          setCart([]);
        }
      } else {
        // Use local storage for guests
        const savedCart = localStorage.getItem("guestCart");
        if (savedCart) {
          setCart(JSON.parse(savedCart));
        } else {
          setCart([]);
        }
      }
    };

    fetchCart();
  }, [currentUser]);

  // Save cart to Firestore or localStorage
  const saveCart = async (newCart: CartItem[]) => {
    if (currentUser) {
      const cartDocRef = doc(db, "carts", currentUser.uid);
      await updateDoc(cartDocRef, { items: newCart });
    } else {
      localStorage.setItem("guestCart", JSON.stringify(newCart));
    }
    setCart(newCart);
  };

  const addToCart = async (product: Product, quantity: number) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;
    
    if (existingItem) {
      newCart = cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      newCart = [...cart, { ...product, quantity }];
    }
    
    await saveCart(newCart);
  };

  const removeFromCart = async (productId: string) => {
    const newCart = cart.filter(item => item.id !== productId);
    await saveCart(newCart);
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    const newCart = cart.map(item => 
      item.id === productId 
        ? { ...item, quantity: quantity }
        : item
    );
    await saveCart(newCart);
  };

  const clearCart = async () => {
    await saveCart([]);
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      cartTotal 
    }}>
      {children}
    </CartContext.Provider>
  );
};
