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
import { auth, googleProvider, db } from "@/lib/firebase"; // Make sure db is imported
import { doc, getDoc } from "firebase/firestore"; // Firestore functions

// Define the context type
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

// Local Storage key for user role
const LOCAL_STORAGE_ROLE_KEY = 'userRole';

// Hook to use AuthContext easily
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// Provider component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(() => {
    return localStorage.getItem(LOCAL_STORAGE_ROLE_KEY);
  });

  // Save role into localStorage whenever it changes
  useEffect(() => {
    if (userRole) {
      localStorage.setItem(LOCAL_STORAGE_ROLE_KEY, userRole);
    } else {
      localStorage.removeItem(LOCAL_STORAGE_ROLE_KEY);
    }
    setIsAdmin(userRole === 'admin');
  }, [userRole]);

  async function signup(email: string, password: string) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    setUserRole('user'); // Default role after signup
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
      const result = await signInWithPopup(auth, googleProvider);
      if (!userRole) {
        setUserRole('user'); // Default role for Google Sign-In
      }
      return result;
    } catch (error) {
      console.error("Google sign-in error:", error);
      throw error;
    }
  }

  // Fetch user role from Firestore after login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);

      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          
          if (userDoc.exists()) {
            const data = userDoc.data();
            const role = data?.role || 'user';
            setUserRole(role);
            setIsAdmin(role === 'admin');
          } else {
            console.warn("No user document found, setting default role.");
            setUserRole('user');
            setIsAdmin(false);
          }
        } catch (error) {
          console.error("Error fetching user role:", error);
          setUserRole('user');
          setIsAdmin(false);
        }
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
    setUserRole
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;