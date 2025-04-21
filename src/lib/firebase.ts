import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, collection, doc, setDoc, getDocs, deleteDoc, addDoc, getDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase configuration - replace with your actual Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyC_lCoH59J2i2Bf865s04BPP0oJQup62uU", // Using the API key from your error logs
  authDomain: "rizastore-demo.firebaseapp.com",
  projectId: "rizastore-demo",
  storageBucket: "rizastore-demo.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcdef"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

// Sample products data for India (in INR)
export const sampleProducts = [
  {
    id: "p1",
    name: "Eco-Friendly Rice Husk Mug - Natural",
    price: 399,
    description: "Handcrafted eco-friendly mug made from rice husk. Perfect for your morning chai or coffee. Sustainable and biodegradable.",
    imageUrl: "https://placehold.co/400x400?text=Natural+Mug",
    size: "Regular",
    color: "Beige",
    featured: true
  },
  {
    id: "p2",
    name: "Eco-Friendly Rice Husk Mug - Blue",
    price: 449,
    description: "Vibrant blue handcrafted eco-friendly mug made from rice husk. Ideal for hot beverages. Sustainable and stylish.",
    imageUrl: "https://placehold.co/400x400?text=Blue+Mug",
    size: "Large",
    color: "Blue",
    featured: true
  },
  {
    id: "p3",
    name: "Premium Rice Husk Travel Cup",
    price: 599,
    description: "Travel cup made from rice husk with a secure lid. Perfect for your on-the-go chai or coffee needs. Eco-friendly and durable.",
    imageUrl: "https://placehold.co/400x400?text=Travel+Cup",
    size: "Travel",
    color: "Green",
    featured: true
  },
  {
    id: "p4",
    name: "Rice Husk Tea Set - 4 Pieces",
    price: 1299,
    description: "Complete tea set including 4 rice husk mugs. Perfect for serving guests. Eco-friendly and elegant design.",
    imageUrl: "https://placehold.co/400x400?text=Tea+Set",
    size: "Set",
    color: "Assorted",
    featured: false
  },
  {
    id: "p5",
    name: "Children's Rice Husk Sippy Cup",
    price: 349,
    description: "Safe and eco-friendly sippy cup for children. Made from natural rice husk material. BPA-free and biodegradable.",
    imageUrl: "https://placehold.co/400x400?text=Sippy+Cup",
    size: "Small",
    color: "Pink",
    featured: false
  },
  {
    id: "p6",
    name: "Premium Rice Husk Coffee Mug with Bamboo Handle",
    price: 549,
    description: "Elegant coffee mug with a bamboo handle for comfortable grip. Made from sustainable rice husk material.",
    imageUrl: "https://placehold.co/400x400?text=Bamboo+Handle",
    size: "Regular",
    color: "Brown",
    featured: true
  },
  {
    id: "p7",
    name: "Eco-Friendly Dinner Plate Set - 4 Pieces",
    price: 1499,
    description: "Set of 4 dinner plates made from sustainable rice husk material. Perfect for your dining table. Microwave safe.",
    imageUrl: "https://placehold.co/400x400?text=Dinner+Plates",
    size: "Regular",
    color: "Natural",
    featured: true
  },
  {
    id: "p8",
    name: "Rice Husk Cutlery Set - 16 Pieces",
    price: 899,
    description: "Complete cutlery set made from biodegradable rice husk material. Includes forks, knives, and spoons for 4 people.",
    imageUrl: "https://placehold.co/400x400?text=Cutlery+Set",
    size: "Standard",
    color: "Natural",
    featured: false
  }
];

// Add admin user to sample users
export const sampleUsers = {
  admin: {
    email: "admin@rizastore.com",
    password: "admin123",
    role: "admin"
  },
  user: {
    email: "user@example.com",
    password: "user123",
    role: "user"
  }
};

// Sample orders data
export const sampleOrders = [
  {
    id: "o1",
    userId: "user123",
    products: [
      { productId: "p1", quantity: 2 },
      { productId: "p3", quantity: 1 }
    ],
    total: 1397,
    status: "pending",
    createdAt: new Date().toISOString(),
    address: "123 Green Street, Mumbai, Maharashtra, 400001, India",
    paymentMethod: "Cash on Delivery"
  },
  {
    id: "o2",
    userId: "user456",
    products: [
      { productId: "p2", quantity: 1 },
      { productId: "p4", quantity: 1 }
    ],
    total: 1748,
    status: "shipped",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    address: "456 Eco Lane, Delhi, 110001, India",
    paymentMethod: "Online Payment"
  },
  {
    id: "o3",
    userId: "user789",
    products: [
      { productId: "p7", quantity: 2 },
      { productId: "p8", quantity: 1 }
    ],
    total: 3897,
    status: "delivered",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
    address: "789 Sustainable Road, Bangalore, Karnataka, 560001, India",
    paymentMethod: "Online Payment"
  }
];

// Function to initialize the Firestore database with sample data
export const initializeDatabase = async () => {
  try {
    // Add products
    const productsCollection = collection(db, "products");
    const productsSnapshot = await getDocs(productsCollection);
    
    if (productsSnapshot.empty) {
      console.log("No products found, adding sample products");
      for (const product of sampleProducts) {
        await setDoc(doc(db, "products", product.id), product);
      }
    }
    
    // Add sample orders (if needed)
    const ordersCollection = collection(db, "orders");
    const ordersSnapshot = await getDocs(ordersCollection);
    
    if (ordersSnapshot.empty) {
      console.log("No orders found, adding sample orders");
      for (const order of sampleOrders) {
        await setDoc(doc(db, "orders", order.id), order);
      }
    }

    // Add admin user to Firestore for proper admin authorization
    const usersCollection = collection(db, "users");
    await setDoc(doc(db, "users", "admin"), {
      email: sampleUsers.admin.email,
      role: "admin",
      createdAt: new Date().toISOString()
    });
    
    console.log("Database initialized successfully!");
    return true;
  } catch (error) {
    console.error("Error initializing database:", error);
    return false;
  }
};

// Function to check if a user is an admin
export const isAdminUser = async (email) => {
  if (!email) return false;
  
  try {
    // First check if it's the hardcoded admin email
    if (email === sampleUsers.admin.email) return true;
    
    // Then check the users collection in Firestore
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

export default app;
