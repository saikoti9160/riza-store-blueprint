
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, collection, doc, setDoc, getDocs, deleteDoc, addDoc, getDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// In production, use environment variables for these values
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

// Sample orders for demonstration purposes
export const sampleOrders = [
  {
    id: "ORD12345",
    userId: "user123",
    products: [
      { productId: "prod1", quantity: 2 },
      { productId: "prod2", quantity: 1 }
    ],
    total: 2999.98,
    status: "delivered",
    createdAt: "2023-10-15T14:30:00Z",
    address: "123 Main St, City, Country",
    paymentMethod: "card"
  },
  {
    id: "ORD12346",
    userId: "user123",
    products: [
      { productId: "prod3", quantity: 1 }
    ],
    total: 1299.99,
    status: "shipped",
    createdAt: "2023-11-20T09:45:00Z",
    address: "123 Main St, City, Country",
    paymentMethod: "card"
  }
];

// Function to check if a user is an admin
export const isAdminUser = async (email) => {
  if (!email) return false;
  
  try {
    const userRef = doc(db, "users", email.replace(/\./g, ","));
    const userDoc = await getDoc(userRef);
    
    return userDoc.exists() && userDoc.data().role === "admin";
  } catch (error) {
    console.error("Error checking admin status:", error);
    return false;
  }
};

// Function to add a new order
export const addOrder = async (orderData) => {
  try {
    const ordersCollection = collection(db, "orders");
    const newOrderRef = await addDoc(ordersCollection, {
      ...orderData,
      createdAt: new Date().toISOString(),
      status: "pending"
    });
    return newOrderRef.id;
  } catch (error) {
    console.error("Error adding order:", error);
    throw error;
  }
};

// Function to initialize sample database data (for development purposes)
export const initializeDatabase = async () => {
  try {
    // Add sample products
    const productsCollection = collection(db, "products");
    
    // Check if products already exist
    const productsSnapshot = await getDocs(productsCollection);
    if (!productsSnapshot.empty) {
      console.log("Database already has products, skipping initialization");
      return true;
    }
    
    // Add sample products
    const sampleProducts = [
      {
        name: "Eco-Friendly Water Bottle",
        description: "Sustainable water bottle made from biodegradable materials.",
        category: "accessories",
        basePrice: 599,
        thumbnailUrl: "https://placehold.co/400x400?text=Water+Bottle",
        featured: true,
        createdAt: new Date().toISOString(),
        price: 599,
        variants: [
          {
            color: "Green",
            size: "M",
            stock: 25,
            additionalPrice: 0
          },
          {
            color: "Blue",
            size: "M",
            stock: 15,
            additionalPrice: 0
          }
        ]
      },
      {
        name: "Organic Cotton T-Shirt",
        description: "100% organic cotton t-shirt with sustainable dyes.",
        category: "clothing",
        basePrice: 899,
        thumbnailUrl: "https://placehold.co/400x400?text=T-Shirt",
        featured: false,
        createdAt: new Date().toISOString(),
        price: 899,
        variants: [
          {
            color: "White",
            size: "M",
            stock: 20,
            additionalPrice: 0
          },
          {
            color: "Black",
            size: "L",
            stock: 15,
            additionalPrice: 50
          }
        ]
      }
    ];
    
    for (const product of sampleProducts) {
      await addDoc(productsCollection, product);
    }
    
    console.log("Sample database initialized successfully");
    return true;
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
};

export default app;
