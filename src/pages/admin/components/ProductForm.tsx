
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import VariantForm, { ProductVariant } from "./VariantForm";

interface ProductFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingProduct: any;
  formData: { name: string; description: string; featured: boolean; };
  setFormData: (data: any) => void;
  variants: ProductVariant[];
  setVariants: (v: ProductVariant[]) => void;
  variantForm: any;
  setVariantForm: (v: any) => void;
  variantEditIndex: number | null;
  setVariantEditIndex: (n: number | null) => void;
  handleAddOrEditVariant: (e: React.FormEvent) => Promise<void>;
  handleEditVariant: (index: number) => void;
  handleDeleteVariant: (index: number) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  isLoading: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({
  open, onOpenChange,
  editingProduct, formData, setFormData,
  variants, setVariants,
  variantForm, setVariantForm,
  variantEditIndex, setVariantEditIndex,
  handleAddOrEditVariant, handleEditVariant, handleDeleteVariant,
  handleSubmit, isLoading
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            required
          />
        </div>
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="featured"
            checked={formData.featured}
            onChange={e => setFormData({ ...formData, featured: e.target.checked })}
          />
          <Label htmlFor="featured">Featured</Label>
        </div>
        <VariantForm
          variants={variants}
          variantForm={variantForm}
          variantEditIndex={variantEditIndex}
          setVariantForm={setVariantForm}
          handleAddOrEditVariant={handleAddOrEditVariant}
          handleEditVariant={handleEditVariant}
          handleDeleteVariant={handleDeleteVariant}
        />
        <DialogFooter>
          <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Saving...' : editingProduct ? 'Update Product' : 'Create Product'}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
);

export default ProductForm;
