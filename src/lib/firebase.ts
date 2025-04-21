
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, collection, doc, setDoc, getDocs, deleteDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Replace with your own Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

// Sample products data for India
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
  }
];

// Sample users data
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
    address: "123 Green Street, Mumbai, Maharashtra, 400001, India"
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
    address: "456 Eco Lane, Delhi, 110001, India"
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
    
    console.log("Database initialized successfully!");
    return true;
  } catch (error) {
    console.error("Error initializing database:", error);
    return false;
  }
};

export default app;
