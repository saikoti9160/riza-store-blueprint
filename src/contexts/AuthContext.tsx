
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
  checkAdminStatus: (email: string) => Promise<boolean>;
  checkIfAdminWithCurrentUser: () => Promise<boolean>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

/**
 * Checks if the current logged-in user is an admin.
 * Example usage: call this after user logs in.
 */
export async function checkIfAdminWithCurrentUser() {
  const user = auth.currentUser;
  if (!user) return false;
  
  // For demo purposes we'll simplify by checking email
  if (user.email === "admin@rizastore.com") {
    return true;
  }
  return false;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  async function checkAdminStatus(email: string) {
    if (!email) return false;
    
    try {
      // Simple check for demo purposes
      if (email === "admin@rizastore.com") {
        setIsAdmin(true);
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
      // Add user to Firestore - we'll leave this commented to avoid permission issues
      // await setDoc(doc(db, "users", result.user.uid), {
      //   email,
      //   role: email === "admin@rizastore.com" ? "admin" : "user",
      //   createdAt: new Date().toISOString()
      // });
      
      // Set admin status based on email
      if (email === "admin@rizastore.com") {
        setIsAdmin(true);
      }
    } catch (error) {
      console.error("Error creating user document:", error);
    }
    
    return result;
  }

  function login(email: string, password: string) {
    // Set isAdmin flag based on email for demo purposes
    if (email === "admin@rizastore.com") {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    setIsAdmin(false);
    return signOut(auth);
  }

  function googleSignIn() {
    return signInWithPopup(auth, googleProvider);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user?.email) {
        await checkAdminStatus(user.email);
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
    checkAdminStatus,
    checkIfAdminWithCurrentUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
