
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, collection, doc, setDoc, getDocs, deleteDoc, addDoc, getDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_lCoH59J2i2Bf865s04BPP0oJQup62uU",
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

export default app;
