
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
  stockQuantity?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

interface Coupon {
  code: string;
  discountPercent: number;
  expiryDate: Date;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  cartTotal: number;
  itemCount: number;
  isCartOpen: boolean;
  toggleCart: () => void;
  setIsCartOpen: (isOpen: boolean) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  discountAmount: number;
  finalTotal: number;
  isStockAvailable: (productId: string, requestedQuantity: number) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

// Sample coupons for demo purposes
const availableCoupons: Coupon[] = [
  {
    code: "WELCOME10",
    discountPercent: 10,
    expiryDate: new Date("2025-12-31")
  },
  {
    code: "RIZA20",
    discountPercent: 20,
    expiryDate: new Date("2025-06-30")
  },
  {
    code: "SUMMER15",
    discountPercent: 15,
    expiryDate: new Date("2025-08-31")
  }
];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const { currentUser } = useAuth();
  
  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Calculate discount amount
  const discountAmount = appliedCoupon
    ? (cartTotal * appliedCoupon.discountPercent) / 100
    : 0;
    
  // Calculate final total after discount
  const finalTotal = cartTotal - discountAmount;
  
  // Calculate total number of items in the cart
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Toggle cart open/close
  const toggleCart = () => setIsCartOpen(!isCartOpen);

  // Load cart from localStorage or Firestore
  useEffect(() => {
    const loadCart = async () => {
      try {
        const cartKey = currentUser ? `cart_${currentUser.uid}` : "guestCart";
        const savedCart = localStorage.getItem(cartKey);
        
        if (currentUser) {
          // Try to load from Firestore
          const userDoc = doc(db, "users", currentUser.uid);
          const docSnapshot = await getDoc(userDoc);
          
          if (docSnapshot.exists() && docSnapshot.data().cart) {
            setCart(docSnapshot.data().cart);
            return;
          }
        }
        
        if (savedCart) {
          setCart(JSON.parse(savedCart));
        }
      } catch (error) {
        console.error("Error loading cart:", error);
        setCart([]);
      }
    };

    loadCart();
  }, [currentUser]);

  // Check if stock is available for the given product and quantity
  const isStockAvailable = (productId: string, requestedQuantity: number): boolean => {
    const product = cart.find(item => item.id === productId);
    if (!product) return false;
    
    // Default to a large number if stockQuantity is not defined
    const availableStock = product.stockQuantity ?? 999;
    return requestedQuantity <= availableStock;
  };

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
    if (quantity <= 0) {
      toast.error("Please select a valid quantity");
      return;
    }
    
    // Check if we have enough stock (if stockQuantity is provided)
    if (product.stockQuantity !== undefined && quantity > product.stockQuantity) {
      toast.error(`Sorry, only ${product.stockQuantity} items available in stock.`);
      return;
    }
    
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;
    
    if (existingItem) {
      // Check combined quantity against stock limits
      const newQuantity = existingItem.quantity + quantity;
      if (product.stockQuantity !== undefined && newQuantity > product.stockQuantity) {
        toast.error(`Cannot add more. Stock limit is ${product.stockQuantity} items.`);
        return;
      }
      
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
    
    const product = cart.find(item => item.id === productId);
    if (!product) return;
    
    // Check stock availability
    if (product.stockQuantity !== undefined && quantity > product.stockQuantity) {
      toast.error(`Cannot update. Stock limit is ${product.stockQuantity} items.`);
      return;
    }
    
    const newCart = cart.map(item => 
      item.id === productId 
        ? { ...item, quantity }
        : item
    );
    
    await saveCart(newCart);
    toast.success("Cart updated");
  };

  const clearCart = async () => {
    await saveCart([]);
    toast.success("Cart cleared");
  };
  
  // Apply coupon code
  const applyCoupon = async (code: string): Promise<boolean> => {
    // Find the coupon in our available coupons
    const coupon = availableCoupons.find(c => c.code === code);
    
    // Check if coupon exists
    if (!coupon) {
      toast.error("Invalid coupon code");
      return false;
    }
    
    // Check if coupon has expired
    if (new Date() > coupon.expiryDate) {
      toast.error("This coupon has expired");
      return false;
    }
    
    setAppliedCoupon(coupon);
    toast.success(`Coupon ${code} applied! ${coupon.discountPercent}% discount`);
    return true;
  };
  
  // Remove applied coupon
  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast.success("Coupon removed");
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      cartTotal,
      itemCount,
      isCartOpen,
      toggleCart,
      setIsCartOpen,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      discountAmount,
      finalTotal,
      isStockAvailable
    }}>
      {children}
    </CartContext.Provider>
  );
};
