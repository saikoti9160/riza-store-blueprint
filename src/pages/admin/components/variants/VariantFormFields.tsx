
import React, { useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ProductVariant } from '@/types';
import { Image, Upload } from 'lucide-react';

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
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const clearImageSelection = () => {
    setVariant(prev => ({
      ...prev,
      imageFile: null,
      imageUrl: ''
    }));
    
    // Reset the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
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
        
        {variant.imageUrl ? (
          <div className="border rounded-md p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Image Preview</h4>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={clearImageSelection}
                className="text-red-500 hover:text-red-600"
              >
                Remove
              </Button>
            </div>
            <div className="flex justify-center">
              <img 
                src={variant.imageUrl} 
                alt="Variant preview" 
                className="h-40 w-40 object-cover border rounded-md"
              />
            </div>
          </div>
        ) : (
          <div className="border border-dashed rounded-md p-6 text-center">
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="rounded-full bg-gray-100 p-3">
                <Upload className="h-6 w-6 text-gray-400" />
              </div>
              <div className="text-sm text-gray-600">
                <label htmlFor="variantImage" className="cursor-pointer text-blue-600 hover:text-blue-800">
                  Click to upload
                </label>
                <span> or drag and drop</span>
              </div>
              <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
            <Input
              id="variantImage"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleVariantImageChange}
              className="hidden"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default VariantFormFields;
