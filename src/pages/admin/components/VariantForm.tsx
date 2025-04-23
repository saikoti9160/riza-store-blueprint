
import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Pencil, Trash, Square } from "lucide-react";

export interface ProductVariant {
  color: string;
  size: string;
  price: number;
  stock: number;
  imageUrl?: string;
}

interface VariantFormProps {
  variants: ProductVariant[];
  variantForm: {
    color: string;
    size: string;
    price: string;
    stock: string;
    imageFile: File | null;
    imageUrl: string;
  };
  variantEditIndex: number | null;
  setVariantForm: (form: any) => void;
  handleAddOrEditVariant: (e: React.FormEvent) => Promise<void>;
  handleEditVariant: (index: number) => void;
  handleDeleteVariant: (index: number) => void;
}

const VariantForm: React.FC<VariantFormProps> = ({
  variants,
  variantForm,
  variantEditIndex,
  setVariantForm,
  handleAddOrEditVariant,
  handleEditVariant,
  handleDeleteVariant
}) => (
  <div className="py-4 border-t mt-4">
    <h4 className="font-semibold mb-3 text-md">Product Variants</h4>
    <div className="space-y-2 mb-4 max-h-[200px] overflow-y-auto">
      {variants.length === 0 && (
        <div className="text-center p-4 border border-dashed rounded-md">
          <span className="text-sm text-muted-foreground">No variants added yet. Add your first variant below.</span>
        </div>
      )}
      {variants.map((v, i) => (
        <div key={i} className="flex items-center justify-between gap-2 border rounded-md px-3 py-2 bg-muted/30 flex-wrap sm:flex-nowrap">
          <div className="flex flex-wrap gap-2 items-center">
            <Square style={{ color: v.color || "#bbb" }} className="w-6 h-6 border rounded" />
            <div>
              <span className="font-medium capitalize">{v.color}</span>
              <span className="mx-1">·</span>
              <span className="font-medium">{v.size}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">₹{v.price}</span>
              <span className="mx-1">·</span>
              <span className="text-muted-foreground">Stock: {v.stock}</span>
            </div>
            {v.imageUrl && (
              <img src={v.imageUrl} alt="" className="w-8 h-8 border rounded object-cover" />
            )}
          </div>
          <div className="flex ml-auto">
            <Button size="sm" variant="ghost" type="button" onClick={() => handleEditVariant(i)}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" type="button" onClick={() => handleDeleteVariant(i)}>
              <Trash className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
    
    <div className="border rounded-md p-3 bg-muted/10">
      <h5 className="font-medium mb-3 text-sm">{variantEditIndex !== null ? 'Edit Variant' : 'Add New Variant'}</h5>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="varColor" className="text-sm">Color</Label>
          <Input 
            id="varColor" 
            value={variantForm.color} 
            onChange={e => setVariantForm({ ...variantForm, color: e.target.value })} 
            required 
            minLength={1} 
            maxLength={20} 
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="varSize" className="text-sm">Size</Label>
          <Input 
            id="varSize" 
            value={variantForm.size} 
            onChange={e => setVariantForm({ ...variantForm, size: e.target.value })} 
            required 
            minLength={1} 
            maxLength={16} 
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="varPrice" className="text-sm">Price (₹)</Label>
          <Input 
            id="varPrice" 
            type="number" 
            min="1" 
            step="1" 
            value={variantForm.price} 
            onChange={e => setVariantForm({ ...variantForm, price: e.target.value })} 
            required 
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="varStock" className="text-sm">Stock</Label>
          <Input 
            id="varStock" 
            type="number" 
            min="0" 
            step="1" 
            value={variantForm.stock} 
            onChange={e => setVariantForm({ ...variantForm, stock: e.target.value })} 
            required 
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label className="text-sm" htmlFor="varImg">Image</Label>
          <Input 
            id="varImg" 
            type="file" 
            accept="image/*"
            onChange={e => setVariantForm({
              ...variantForm,
              imageFile: e.target.files ? e.target.files[0] : null
            })} 
          />
          {variantForm.imageFile && (
            <p className="text-xs text-muted-foreground mt-1">Selected: {variantForm.imageFile.name}</p>
          )}
          {!variantForm.imageFile && variantForm.imageUrl && (
            <div className="mt-2 flex items-center gap-2">
              <img src={variantForm.imageUrl} alt="" className="w-8 h-8 rounded border" />
              <span className="text-xs text-muted-foreground">Current image</span>
            </div>
          )}
        </div>
        <div className="sm:col-span-2">
          <Button 
            className="w-full sm:w-auto" 
            type="button" 
            onClick={handleAddOrEditVariant}
          >
            {variantEditIndex !== null ? "Update Variant" : "Add Variant"}
          </Button>
        </div>
      </div>
    </div>
  </div>
);

export default VariantForm;
