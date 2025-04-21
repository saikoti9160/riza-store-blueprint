
import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  User, 
  UserCredential,
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut,
  signInWithPopup
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";

type AuthContextType = {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<UserCredential>;
  signup: (email: string, password: string) => Promise<UserCredential>;
  logout: () => Promise<void>;
  googleSignIn: () => Promise<UserCredential | void>;
  loading: boolean;
  isAdmin: boolean;
  userRole: string | null;
  setUserRole: (role: string | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Use local storage for user role persistence
const LOCAL_STORAGE_ROLE_KEY = 'userRole';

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
  const [userRole, setUserRole] = useState<string | null>(() => {
    // Initialize from localStorage if available
    return localStorage.getItem(LOCAL_STORAGE_ROLE_KEY);
  });

  // Persist user role to localStorage whenever it changes
  useEffect(() => {
    if (userRole) {
      localStorage.setItem(LOCAL_STORAGE_ROLE_KEY, userRole);
    } else {
      localStorage.removeItem(LOCAL_STORAGE_ROLE_KEY);
    }
    
    // Set isAdmin based on userRole
    setIsAdmin(userRole === 'admin');
  }, [userRole]);

  async function signup(email: string, password: string) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    
    // Set default user role
    setUserRole('user');
    
    return result;
  }

  async function login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    setIsAdmin(false);
    setUserRole(null);
    return signOut(auth);
  }

  async function googleSignIn() {
    try {
      // Use popup-based authentication instead of redirect
      const result = await signInWithPopup(auth, googleProvider);
      
      // Set default role for new users
      if (!userRole) {
        setUserRole('user');
      }
      
      return result;
    } catch (error) {
      console.error("Google sign in error:", error);
      throw error;
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (!user) {
        // Clear role when user logs out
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
    setUserRole
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
