import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { toast } from "sonner";
import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";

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

  // Load cart from localStorage
  useEffect(() => {
    const loadCart = () => {
      // For simplicity, we'll use localStorage for both users and guests
      const cartKey = currentUser ? `cart_${currentUser.uid}` : "guestCart";
      const savedCart = localStorage.getItem(cartKey);
      
      if (savedCart) {
        try {
          setCart(JSON.parse(savedCart));
        } catch (error) {
          console.error("Error parsing cart data:", error);
          setCart([]);
        }
      } else {
        setCart([]);
      }
    };

    loadCart();
  }, [currentUser]);

  // Helper: persist cart actions to Firestore if user logged in
  const persistCartInFirestore = async (newCart: CartItem[]) => {
    if (!currentUser) return;
    try {
      const userDoc = doc(db, "users", currentUser.uid);
      await setDoc(userDoc, { cart: newCart }, { merge: true });
    } catch (error) {
      console.error("Error syncing cart to Firestore:", error);
    }
  };

  // Save cart to localStorage and Datastore
  const saveCart = async (newCart: CartItem[]) => {
    try {
      const cartKey = currentUser ? `cart_${currentUser.uid}` : "guestCart";
      localStorage.setItem(cartKey, JSON.stringify(newCart));
      setCart(newCart);
      if (currentUser) {
        await persistCartInFirestore(newCart);
      }
    } catch (error) {
      console.error("Error saving cart:", error);
      toast.error("Failed to update cart. Please try again.");
    }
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
      toast.success(`Updated quantity of ${product.name} in cart`);
    } else {
      newCart = [...cart, { ...product, quantity }];
      toast.success(`Added ${product.name} to cart`);
    }
    
    await saveCart(newCart);
  };

  const removeFromCart = async (productId: string) => {
    const productToRemove = cart.find(item => item.id === productId);
    if (productToRemove) {
      toast.success(`Removed ${productToRemove.name} from cart`);
    }
    
    const newCart = cart.filter(item => item.id !== productId);
    await saveCart(newCart);
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    
    const newCart = cart.map(item => 
      item.id === productId 
        ? { ...item, quantity: quantity }
        : item
    );
    
    await saveCart(newCart);
    toast.success("Cart updated");
  };

  const clearCart = async () => {
    await saveCart([]);
    toast.success("Cart cleared");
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
