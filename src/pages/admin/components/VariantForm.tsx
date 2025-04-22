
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
  <div className="py-3 border-t mt-2">
    <h4 className="font-semibold mb-1">Variants (Color, Size, Price, Stock, Image)</h4>
    <div className="space-y-2 mb-2">
      {variants.length === 0 && (
        <span className="block text-xs text-muted-foreground">No variants yet.</span>
      )}
      {variants.map((v, i) => (
        <div key={i} className="flex items-center gap-2 border rounded px-2 py-1 bg-muted/30">
          <div className="flex gap-1 items-center">
            <Square style={{ color: v.color || "#bbb" }} className="w-6 h-6 border rounded" />
            <span className="font-medium capitalize">{v.color}</span>
            <span className="font-medium">{v.size}</span>
            <span className="text-xs opacity-60">₹{v.price}/ea</span>
            <span className="text-xs opacity-80">Stock: {v.stock}</span>
          </div>
          <div>
            <img src={v.imageUrl || ""} alt="" className="w-8 h-8 border rounded object-cover" />
          </div>
          <Button size="icon" variant="ghost" type="button" onClick={() => handleEditVariant(i)}><Pencil className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" type="button" onClick={() => handleDeleteVariant(i)}><Trash className="h-4 w-4" /></Button>
        </div>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-2 items-center">
      <div className="flex items-center">
        <Label htmlFor="varColor" className="mr-1">Color</Label>
        <Input id="varColor" value={variantForm.color} onChange={e => setVariantForm({ ...variantForm, color: e.target.value })} required minLength={1} maxLength={20} className="w-auto" />
      </div>
      <div className="flex items-center">
        <Label htmlFor="varSize" className="mr-1">Size</Label>
        <Input id="varSize" value={variantForm.size} onChange={e => setVariantForm({ ...variantForm, size: e.target.value })} required minLength={1} maxLength={16} className="w-auto" />
      </div>
      <div className="flex items-center">
        <Label htmlFor="varPrice" className="mr-1">Price (INR)</Label>
        <Input id="varPrice" type="number" min="1" step="1" value={variantForm.price} onChange={e => setVariantForm({ ...variantForm, price: e.target.value })} required className="w-auto" />
      </div>
      <div className="flex items-center">
        <Label htmlFor="varStock" className="mr-1">Stock</Label>
        <Input id="varStock" type="number" min="0" step="1" value={variantForm.stock} onChange={e => setVariantForm({ ...variantForm, stock: e.target.value })} required className="w-auto" />
      </div>
      <div className="flex items-center">
        <Label className="mr-1" htmlFor="varImg">Image</Label>
        <Input id="varImg" type="file" accept="image/*"
          onChange={e => setVariantForm({
            ...variantForm,
            imageFile: e.target.files ? e.target.files[0] : null
          })} className="w-auto" />
        {variantForm.imageFile && (
          <span className="ml-1 text-xs text-muted-foreground">Selected: {variantForm.imageFile.name}</span>
        )}
      </div>
      <div>
        <Button size="sm" className="mt-1" type="button" onClick={handleAddOrEditVariant}>
          {variantEditIndex !== null ? "Update Variant" : "Add Variant"}
        </Button>
      </div>
    </div>
  </div>
);

export default VariantForm;
