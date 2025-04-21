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
  try {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const data = userSnap.data();
      return data.role === "admin";
    }
    return false;
  } catch (error) {
    console.error("Error checking admin (by currentUser):", error);
    return false;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  async function checkAdminStatus(email: string) {
    if (!email) return false;
    
    try {
      // Simple check for demo purposes - in production you would use custom claims or a proper DB query
      if (email === "admin@rizastore.com") {
        setIsAdmin(true);
        return true;
      }
      
      // Check Firestore for admin status
      const userRef = doc(db, "users", email.replace(/\./g, ","));
      const userDoc = await getDoc(userRef);
      
      const adminStatus = userDoc.exists() && userDoc.data().role === "admin";
      setIsAdmin(adminStatus);
      return adminStatus;
    } catch (error) {
      console.error("Error checking admin status:", error);
      setIsAdmin(false);
      return false;
    }
  }

  async function signup(email: string, password: string) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    
    // Add user to Firestore
    await setDoc(doc(db, "users", result.user.uid), {
      email,
      role: email === "admin@rizastore.com" ? "admin" : "user", // Auto-assign admin role if using admin email
      createdAt: new Date().toISOString()
    });
    
    return result;
  }

  function login(email: string, password: string) {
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
