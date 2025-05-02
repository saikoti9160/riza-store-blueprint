
import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';

const AdminSettings = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [shippingSettings, setShippingSettings] = useState({
    standardShippingFee: 99,
    freeShippingThreshold: 999,
  });
  
  useEffect(() => {
    fetchSettings();
  }, []);
  
  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const settingsDoc = await getDoc(doc(db, "settings", "shipping"));
      
      if (settingsDoc.exists()) {
        const data = settingsDoc.data();
        setShippingSettings({
          standardShippingFee: data.standardShippingFee || 99,
          freeShippingThreshold: data.freeShippingThreshold || 999,
        });
      }
    } catch (error) {
      console.error("Error fetching shipping settings:", error);
      toast.error("Failed to load shipping settings");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingSettings(prev => ({
      ...prev,
      [name]: Number(value)
    }));
  };
  
  const saveSettings = async () => {
    setIsLoading(true);
    try {
      await setDoc(doc(db, "settings", "shipping"), shippingSettings);
      toast.success("Shipping settings saved successfully!");
    } catch (error) {
      console.error("Error saving shipping settings:", error);
      toast.error("Failed to save shipping settings");
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Settings</h2>
        <p className="text-muted-foreground">Configure your admin dashboard settings</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Shipping Configuration</CardTitle>
          <CardDescription>Configure shipping fees and thresholds</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="standardShippingFee">Standard Shipping Fee (₹)</Label>
                <Input
                  id="standardShippingFee"
                  name="standardShippingFee"
                  type="number"
                  value={shippingSettings.standardShippingFee}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <Label htmlFor="freeShippingThreshold">Free Shipping Threshold (₹)</Label>
                <Input
                  id="freeShippingThreshold"
                  name="freeShippingThreshold"
                  type="number"
                  value={shippingSettings.freeShippingThreshold}
                  onChange={handleInputChange}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Orders above this amount will qualify for free shipping
                </p>
              </div>
            </div>
            <Button 
              onClick={saveSettings}
              disabled={isLoading}
              className="w-full md:w-auto"
            >
              {isLoading ? "Saving..." : "Save Shipping Settings"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminSettings;
