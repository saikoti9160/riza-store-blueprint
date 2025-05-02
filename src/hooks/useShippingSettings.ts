
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface ShippingSettings {
  standardShippingFee: number;
  freeShippingThreshold: number;
}

// Default shipping values
const DEFAULT_SETTINGS: ShippingSettings = {
  standardShippingFee: 99,
  freeShippingThreshold: 999,
};

export const useShippingSettings = () => {
  const [settings, setSettings] = useState<ShippingSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchShippingSettings = async () => {
      setLoading(true);
      try {
        const settingsDoc = await getDoc(doc(db, "settings", "shipping"));
        
        if (settingsDoc.exists()) {
          const data = settingsDoc.data() as ShippingSettings;
          setSettings({
            standardShippingFee: data.standardShippingFee || DEFAULT_SETTINGS.standardShippingFee,
            freeShippingThreshold: data.freeShippingThreshold || DEFAULT_SETTINGS.freeShippingThreshold,
          });
        } else {
          // If no settings document exists yet, use defaults
          setSettings(DEFAULT_SETTINGS);
        }
        setError(null);
      } catch (err) {
        console.error("Error fetching shipping settings:", err);
        setError("Failed to load shipping settings");
        // Still use defaults if there's an error
        setSettings(DEFAULT_SETTINGS);
      } finally {
        setLoading(false);
      }
    };
    
    fetchShippingSettings();
  }, []);
  
  // Calculate shipping fee based on cart total
  const calculateShippingFee = (cartTotal: number): number => {
    return cartTotal >= settings.freeShippingThreshold ? 0 : settings.standardShippingFee;
  };
  
  return {
    settings,
    loading,
    error,
    calculateShippingFee,
  };
};
