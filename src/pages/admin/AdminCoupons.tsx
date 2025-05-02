
import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { collection, addDoc, getDocs, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';
import { CalendarDays, Trash, Tag, Edit, Plus } from 'lucide-react';

interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchase: number;
  expiryDate: string;
  isActive: boolean;
}

const AdminCoupons = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentCoupon, setCurrentCoupon] = useState<Coupon | null>(null);
  
  // Form state
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState<number>(10);
  const [minPurchase, setMinPurchase] = useState<number>(0);
  const [expiryDate, setExpiryDate] = useState<string>('');
  const [isActive, setIsActive] = useState<boolean>(true);
  
  useEffect(() => {
    fetchCoupons();
  }, []);
  
  const fetchCoupons = async () => {
    setIsLoading(true);
    try {
      const couponsCollection = collection(db, "coupons");
      const couponSnapshot = await getDocs(couponsCollection);
      
      if (!couponSnapshot.empty) {
        const couponsList = couponSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            code: data.code,
            discountType: data.discountType,
            discountValue: data.discountValue,
            minPurchase: data.minPurchase,
            expiryDate: data.expiryDate,
            isActive: data.isActive
          };
        });
        setCoupons(couponsList);
      }
    } catch (error) {
      console.error("Error fetching coupons:", error);
      toast.error("Failed to load coupons");
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetForm = () => {
    setCode('');
    setDiscountType('percentage');
    setDiscountValue(10);
    setMinPurchase(0);
    setExpiryDate('');
    setIsActive(true);
    setIsEditMode(false);
    setCurrentCoupon(null);
  };
  
  const openAddDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };
  
  const openEditDialog = (coupon: Coupon) => {
    setCurrentCoupon(coupon);
    setCode(coupon.code);
    setDiscountType(coupon.discountType);
    setDiscountValue(coupon.discountValue);
    setMinPurchase(coupon.minPurchase);
    setExpiryDate(coupon.expiryDate);
    setIsActive(coupon.isActive);
    setIsEditMode(true);
    setIsDialogOpen(true);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!code.trim()) {
      toast.error("Coupon code is required");
      return;
    }
    
    if (discountValue <= 0) {
      toast.error("Discount value must be greater than 0");
      return;
    }
    
    if (discountType === 'percentage' && discountValue > 100) {
      toast.error("Percentage discount cannot exceed 100%");
      return;
    }
    
    const couponData = {
      code: code.toUpperCase().trim(),
      discountType,
      discountValue,
      minPurchase,
      expiryDate: expiryDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      isActive
    };
    
    try {
      setIsLoading(true);
      
      if (isEditMode && currentCoupon) {
        // Update existing coupon
        await updateDoc(doc(db, "coupons", currentCoupon.id), couponData);
        toast.success("Coupon updated successfully");
      } else {
        // Check if coupon code already exists
        const existingCode = coupons.find(c => c.code === couponData.code);
        if (existingCode) {
          toast.error("Coupon code already exists");
          setIsLoading(false);
          return;
        }
        
        // Add new coupon
        await addDoc(collection(db, "coupons"), couponData);
        toast.success("Coupon created successfully");
      }
      
      setIsDialogOpen(false);
      resetForm();
      fetchCoupons();
    } catch (error) {
      console.error("Error saving coupon:", error);
      toast.error("Failed to save coupon");
    } finally {
      setIsLoading(false);
    }
  };
  
  const deleteCoupon = async (id: string) => {
    if (confirm("Are you sure you want to delete this coupon?")) {
      try {
        setIsLoading(true);
        await deleteDoc(doc(db, "coupons", id));
        toast.success("Coupon deleted successfully");
        fetchCoupons();
      } catch (error) {
        console.error("Error deleting coupon:", error);
        toast.error("Failed to delete coupon");
      } finally {
        setIsLoading(false);
      }
    }
  };
  
  const toggleCouponStatus = async (coupon: Coupon) => {
    try {
      const newStatus = !coupon.isActive;
      await updateDoc(doc(db, "coupons", coupon.id), {
        isActive: newStatus
      });
      toast.success(`Coupon ${newStatus ? 'activated' : 'deactivated'}`);
      fetchCoupons();
    } catch (error) {
      console.error("Error updating coupon status:", error);
      toast.error("Failed to update coupon status");
    }
  };
  
  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Discount Coupons</h2>
        <p className="text-muted-foreground">Manage discount coupons for your store</p>
      </div>

      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Coupons</CardTitle>
            <CardDescription>Create and manage discount codes</CardDescription>
          </div>
          <Button 
            onClick={openAddDialog}
            className="bg-riza-brown hover:bg-riza-brown/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Coupon
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading && coupons.length === 0 ? (
            <div className="animate-pulse space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-gray-100 rounded-md"></div>
              ))}
            </div>
          ) : coupons.length === 0 ? (
            <div className="text-center py-6">
              <Tag className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-gray-500">No coupons found</h3>
              <p className="text-sm text-gray-400 mt-1">Create your first coupon to offer discounts</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Code</th>
                    <th className="text-left py-3 px-4">Discount</th>
                    <th className="text-left py-3 px-4">Min. Purchase</th>
                    <th className="text-left py-3 px-4">Expiry</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-right py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {coupons.map((coupon) => (
                    <tr key={coupon.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{coupon.code}</td>
                      <td className="py-3 px-4">
                        {coupon.discountType === 'percentage' 
                          ? `${coupon.discountValue}%` 
                          : `₹${coupon.discountValue}`}
                      </td>
                      <td className="py-3 px-4">
                        {coupon.minPurchase > 0 ? `₹${coupon.minPurchase}` : 'None'}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <CalendarDays className="h-4 w-4 mr-2 text-gray-500" />
                          {coupon.expiryDate || 'No expiry'}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          coupon.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {coupon.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleCouponStatus(coupon)}
                          className={coupon.isActive ? "text-red-500" : "text-green-500"}
                        >
                          {coupon.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(coupon)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteCoupon(coupon.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Coupon Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{isEditMode ? 'Edit Coupon' : 'Add New Coupon'}</DialogTitle>
            <DialogDescription>
              {isEditMode 
                ? 'Make changes to the existing coupon'
                : 'Create a new discount coupon for your store'}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="code">Coupon Code</Label>
                <Input
                  id="code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="e.g. SUMMER20"
                  className="uppercase"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="discountType">Discount Type</Label>
                  <select
                    id="discountType"
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value as 'percentage' | 'fixed')}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="discountValue">
                    {discountType === 'percentage' ? 'Discount (%)' : 'Discount (₹)'}
                  </Label>
                  <Input
                    id="discountValue"
                    type="number"
                    min="0"
                    max={discountType === 'percentage' ? '100' : undefined}
                    value={discountValue}
                    onChange={(e) => setDiscountValue(Number(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="minPurchase">Minimum Purchase (₹)</Label>
                  <Input
                    id="minPurchase"
                    type="number"
                    min="0"
                    value={minPurchase}
                    onChange={(e) => setMinPurchase(Number(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="expiryDate">Expiry Date</Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="isActive" className="cursor-pointer">Active</Label>
              </div>
            </div>
            
            <DialogFooter>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                className="bg-riza-brown hover:bg-riza-brown/90"
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : isEditMode ? 'Update Coupon' : 'Create Coupon'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default AdminCoupons;
