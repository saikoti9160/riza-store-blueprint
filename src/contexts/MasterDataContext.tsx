
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { collection, getDocs, doc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { MasterData, MasterDataCategory, MasterDataColor, MasterDataSize } from "@/types";

interface MasterDataContextType {
  masterData: MasterData;
  loading: boolean;
  error: string | null;
  refreshMasterData: () => Promise<void>;
  addCategory: (category: Omit<MasterDataCategory, "id">) => Promise<void>;
  updateCategory: (category: MasterDataCategory) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  addColor: (color: Omit<MasterDataColor, "id">) => Promise<void>;
  updateColor: (color: MasterDataColor) => Promise<void>;
  deleteColor: (id: string) => Promise<void>;
  addSize: (size: Omit<MasterDataSize, "id">) => Promise<void>;
  updateSize: (size: MasterDataSize) => Promise<void>;
  deleteSize: (id: string) => Promise<void>;
}

const defaultMasterData: MasterData = {
  categories: [],
  colors: [],
  sizes: []
};

const MasterDataContext = createContext<MasterDataContextType | undefined>(undefined);

export function MasterDataProvider({ children }: { children: ReactNode }) {
  const [masterData, setMasterData] = useState<MasterData>(defaultMasterData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshMasterData = async () => {
    try {
      setLoading(true);
      const categoriesSnapshot = await getDocs(collection(db, "masterData", "categories", "items"));
      const colorsSnapshot = await getDocs(collection(db, "masterData", "colors", "items"));
      const sizesSnapshot = await getDocs(collection(db, "masterData", "sizes", "items"));
      
      const categories = categoriesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MasterDataCategory[];
      
      const colors = colorsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MasterDataColor[];
      
      const sizes = sizesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MasterDataSize[];
      
      setMasterData({
        categories,
        colors,
        sizes
      });
      
      setError(null);
    } catch (err) {
      console.error("Error fetching master data:", err);
      setError("Failed to load master data");
    } finally {
      setLoading(false);
    }
  };

  // Add category
  const addCategory = async (category: Omit<MasterDataCategory, "id">) => {
    try {
      const newCategoryRef = doc(collection(db, "masterData", "categories", "items"));
      await setDoc(newCategoryRef, category);
      await refreshMasterData();
    } catch (err) {
      console.error("Error adding category:", err);
      throw err;
    }
  };

  // Update category
  const updateCategory = async (category: MasterDataCategory) => {
    try {
      const { id, ...categoryData } = category;
      await updateDoc(doc(db, "masterData", "categories", "items", id), categoryData);
      await refreshMasterData();
    } catch (err) {
      console.error("Error updating category:", err);
      throw err;
    }
  };

  // Delete category
  const deleteCategory = async (id: string) => {
    try {
      await deleteDoc(doc(db, "masterData", "categories", "items", id));
      await refreshMasterData();
    } catch (err) {
      console.error("Error deleting category:", err);
      throw err;
    }
  };

  // Add color
  const addColor = async (color: Omit<MasterDataColor, "id">) => {
    try {
      const newColorRef = doc(collection(db, "masterData", "colors", "items"));
      await setDoc(newColorRef, color);
      await refreshMasterData();
    } catch (err) {
      console.error("Error adding color:", err);
      throw err;
    }
  };

  // Update color
  const updateColor = async (color: MasterDataColor) => {
    try {
      const { id, ...colorData } = color;
      await updateDoc(doc(db, "masterData", "colors", "items", id), colorData);
      await refreshMasterData();
    } catch (err) {
      console.error("Error updating color:", err);
      throw err;
    }
  };

  // Delete color
  const deleteColor = async (id: string) => {
    try {
      await deleteDoc(doc(db, "masterData", "colors", "items", id));
      await refreshMasterData();
    } catch (err) {
      console.error("Error deleting color:", err);
      throw err;
    }
  };

  // Add size
  const addSize = async (size: Omit<MasterDataSize, "id">) => {
    try {
      const newSizeRef = doc(collection(db, "masterData", "sizes", "items"));
      await setDoc(newSizeRef, size);
      await refreshMasterData();
    } catch (err) {
      console.error("Error adding size:", err);
      throw err;
    }
  };

  // Update size
  const updateSize = async (size: MasterDataSize) => {
    try {
      const { id, ...sizeData } = size;
      await updateDoc(doc(db, "masterData", "sizes", "items", id), sizeData);
      await refreshMasterData();
    } catch (err) {
      console.error("Error updating size:", err);
      throw err;
    }
  };

  // Delete size
  const deleteSize = async (id: string) => {
    try {
      await deleteDoc(doc(db, "masterData", "sizes", "items", id));
      await refreshMasterData();
    } catch (err) {
      console.error("Error deleting size:", err);
      throw err;
    }
  };

  useEffect(() => {
    refreshMasterData();
  }, []);

  return (
    <MasterDataContext.Provider 
      value={{ 
        masterData, 
        loading, 
        error, 
        refreshMasterData,
        addCategory,
        updateCategory,
        deleteCategory,
        addColor,
        updateColor,
        deleteColor,
        addSize,
        updateSize,
        deleteSize
      }}
    >
      {children}
    </MasterDataContext.Provider>
  );
}

export const useMasterData = () => {
  const context = useContext(MasterDataContext);
  if (!context) {
    throw new Error("useMasterData must be used within a MasterDataProvider");
  }
  return context;
};
