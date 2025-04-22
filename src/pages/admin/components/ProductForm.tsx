
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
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
    <DialogContent className="max-w-3xl w-[95%] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="text-xl">{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium">Product Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            required
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description" className="text-sm font-medium">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            required
            className="min-h-[100px] w-full"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="featured"
            checked={formData.featured}
            onCheckedChange={(checked) => setFormData({ ...formData, featured: !!checked })}
          />
          <Label htmlFor="featured" className="text-sm font-medium">Featured Product</Label>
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
        <DialogFooter className="pt-4 sm:space-x-2">
          <Button variant="outline" type="button" onClick={() => onOpenChange(false)} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? 'Saving...' : editingProduct ? 'Update Product' : 'Create Product'}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
);

export default ProductForm;
