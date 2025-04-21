
import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  User, 
  UserCredential,
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut 
} from "firebase/auth";
import { auth, googleProvider, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

type AuthContextType = {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<UserCredential>;
  signup: (email: string, password: string) => Promise<UserCredential>;
  logout: () => Promise<void>;
  googleSignIn: () => Promise<UserCredential>;
  loading: boolean;
  isAdmin: boolean;
  userRole: string | null;
  checkAdminStatus: (userId: string) => Promise<boolean>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  async function checkAdminStatus(userId: string) {
    if (!userId) return false;
    
    try {
      // First try to get user from Firestore
      const userDocRef = doc(db, "users", userId);
      
      try {
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setUserRole(userData.role || null);
          
          // Check if user has admin role
          if (userData.role === "admin") {
            console.log("Admin user found in Firestore");
            setIsAdmin(true);
            return true;
          }
        }
      } catch (error) {
        console.error("Error accessing Firestore:", error);
        // If there's a Firestore error, fall back to email check
      }
      
      // Fallback: Check if current user's email is admin email
      if (currentUser?.email === "admin@rizastore.com") {
        console.log("Admin email detected as fallback");
        setIsAdmin(true);
        setUserRole("admin");
        return true;
      }
      
      setIsAdmin(false);
      return false;
    } catch (error) {
      console.error("Error checking admin status:", error);
      setIsAdmin(false);
      return false;
    }
  }

  async function signup(email: string, password: string) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    
    try {
      // For demo purposes - try to write to Firestore but handle errors gracefully
      try {
        await setDoc(doc(db, "users", result.user.uid), {
          email,
          role: email === "admin@rizastore.com" ? "admin" : "user",
          createdAt: new Date().toISOString()
        });
        
        // Set user role right away
        setUserRole(email === "admin@rizastore.com" ? "admin" : "user");
        
        if (email === "admin@rizastore.com") {
          setIsAdmin(true);
        }
      } catch (firestoreError) {
        console.error("Could not write to Firestore:", firestoreError);
        // Still set the role in memory even if Firestore write fails
        setUserRole(email === "admin@rizastore.com" ? "admin" : "user");
        if (email === "admin@rizastore.com") {
          setIsAdmin(true);
        }
      }
    } catch (error) {
      console.error("Error handling user role:", error);
    }
    
    return result;
  }

  async function login(email: string, password: string) {
    // Set isAdmin flag based on email for demo purposes
    if (email === "admin@rizastore.com") {
      setIsAdmin(true);
      setUserRole("admin");
    } else {
      setIsAdmin(false);
      setUserRole("user");
    }
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    setIsAdmin(false);
    setUserRole(null);
    return signOut(auth);
  }

  async function googleSignIn() {
    const result = await signInWithPopup(auth, googleProvider);
    
    // Check if this Google user already exists in our users collection
    try {
      const userDocRef = doc(db, "users", result.user.uid);
      
      try {
        const userDoc = await getDoc(userDocRef);
        
        if (!userDoc.exists()) {
          // Create a new user record
          await setDoc(userDocRef, {
            email: result.user.email,
            role: result.user.email === "admin@rizastore.com" ? "admin" : "user",
            createdAt: new Date().toISOString()
          });
        }
        
        // Set user role based on the document
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setUserRole(userData.role || "user");
          setIsAdmin(userData.role === "admin");
        } else {
          setUserRole(result.user.email === "admin@rizastore.com" ? "admin" : "user");
          setIsAdmin(result.user.email === "admin@rizastore.com");
        }
      } catch (firestoreError) {
        console.error("Could not access Firestore:", firestoreError);
        // Fallback to email check
        setUserRole(result.user.email === "admin@rizastore.com" ? "admin" : "user");
        setIsAdmin(result.user.email === "admin@rizastore.com");
      }
    } catch (error) {
      console.error("Error handling Google sign-in:", error);
    }
    
    return result;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        // Check user role when auth state changes
        await checkAdminStatus(user.uid);
      } else {
        setUserRole(null);
        setIsAdmin(false);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    signup,
    logout,
    googleSignIn,
    loading,
    isAdmin,
    userRole,
    checkAdminStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
