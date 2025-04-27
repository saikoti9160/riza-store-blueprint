
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ProductVariant } from '@/types';

interface VariantFormFieldsProps {
  variant: ProductVariant;
  setVariant: React.Dispatch<React.SetStateAction<ProductVariant>>;
  setShowError: (show: boolean) => void;
}

export const colorOptions = [
  'Red', 'Blue', 'Green', 'Black', 'White', 'Yellow', 
  'Purple', 'Pink', 'Orange', 'Grey', 'Brown', 'Navy'
];

export const sizeOptions = [
  'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'
];

const VariantFormFields = ({ variant, setVariant, setShowError }: VariantFormFieldsProps) => {
  const handleVariantImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVariant(prev => ({
        ...prev,
        imageFile: file,
        imageUrl: URL.createObjectURL(file)
      }));
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="color">Color *</Label>
        <Select
          value={variant.color}
          onValueChange={(value) => {
            setVariant(prev => ({ ...prev, color: value }));
            setShowError(false);
          }}
        >
          <SelectTrigger id="color">
            <SelectValue placeholder="Select color" />
          </SelectTrigger>
          <SelectContent>
            {colorOptions.map(color => (
              <SelectItem key={color} value={color}>
                {color}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="size">Size *</Label>
        <Select
          value={variant.size}
          onValueChange={(value) => {
            setVariant(prev => ({ ...prev, size: value }));
            setShowError(false);
          }}
        >
          <SelectTrigger id="size">
            <SelectValue placeholder="Select size" />
          </SelectTrigger>
          <SelectContent>
            {sizeOptions.map(size => (
              <SelectItem key={size} value={size}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="stock">Stock Quantity *</Label>
        <Input
          id="stock"
          type="number"
          value={variant.stock || ''}
          onChange={(e) => {
            setVariant(prev => ({ 
              ...prev, 
              stock: parseInt(e.target.value) || 0 
            }));
            setShowError(false);
          }}
          placeholder="0"
          min="0"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="additionalPrice">Additional Price (₹)</Label>
        <Input
          id="additionalPrice"
          type="number"
          value={variant.additionalPrice || ''}
          onChange={(e) => {
            setVariant(prev => ({ 
              ...prev, 
              additionalPrice: parseFloat(e.target.value) || 0 
            }));
          }}
          placeholder="0.00"
          min="0"
          step="0.01"
        />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="variantImage">Variant Image</Label>
        <Input
          id="variantImage"
          type="file"
          accept="image/*"
          onChange={handleVariantImageChange}
        />
        {variant.imageUrl && (
          <div className="mt-2">
            <img 
              src={variant.imageUrl} 
              alt="Variant preview" 
              className="h-32 w-32 object-cover border rounded-md"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default VariantFormFields;
