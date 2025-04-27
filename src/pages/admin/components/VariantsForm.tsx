
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Edit, Trash, AlertCircle, Image } from 'lucide-react';
import { toast } from 'sonner';
import { ProductVariant } from '@/types';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface VariantsFormProps {
  variants: ProductVariant[];
  setVariants: React.Dispatch<React.SetStateAction<ProductVariant[]>>;
}

const colorOptions = [
  'Red', 'Blue', 'Green', 'Black', 'White', 'Yellow', 
  'Purple', 'Pink', 'Orange', 'Grey', 'Brown', 'Navy'
];

const sizeOptions = [
  'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'
];

const emptyVariant: ProductVariant = {
  color: '',
  size: '',
  stock: 0,
  additionalPrice: 0,
  imageFile: null,
  imageUrl: '',
};

const VariantsForm: React.FC<VariantsFormProps> = ({ variants, setVariants }) => {
  const [variant, setVariant] = useState<ProductVariant>({ ...emptyVariant });
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const resetForm = () => {
    setVariant({ ...emptyVariant });
    setEditIndex(null);
    setShowError(false);
  };

  const validateVariant = () => {
    if (!variant.color) {
      setErrorMessage('Please select a color');
      setShowError(true);
      return false;
    }
    
    if (!variant.size) {
      setErrorMessage('Please select a size');
      setShowError(true);
      return false;
    }
    
    if (variant.stock < 0) {
      setErrorMessage('Stock cannot be negative');
      setShowError(true);
      return false;
    }
    
    // Check for duplicate color-size combination
    const isDuplicate = variants.some((v, index) => {
      // Skip checking against itself when editing
      if (editIndex !== null && index === editIndex) return false;
      return v.color === variant.color && v.size === variant.size;
    });
    
    if (isDuplicate) {
      setErrorMessage('This color and size combination already exists');
      setShowError(true);
      return false;
    }
    
    setShowError(false);
    return true;
  };

  const handleAddVariant = () => {
    if (!validateVariant()) return;
    
    if (editIndex !== null) {
      // Update existing variant
      setVariants(prev => 
        prev.map((v, i) => i === editIndex ? variant : v)
      );
      toast.success('Variant updated');
    } else {
      // Add new variant
      setVariants(prev => [...prev, variant]);
      toast.success('Variant added');
    }
    
    resetForm();
  };

  const handleEditVariant = (index: number) => {
    setVariant({ ...variants[index] });
    setEditIndex(index);
  };

  const handleDeleteVariant = (index: number) => {
    if (confirm('Are you sure you want to delete this variant?')) {
      setVariants(prev => prev.filter((_, i) => i !== index));
      toast.success('Variant deleted');
      
      // Reset form if deleting the currently editing variant
      if (editIndex === index) {
        resetForm();
      }
    }
  };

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
    <div className="space-y-6">
      {variants.length === 0 && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please add at least one product variant with size and color.
          </AlertDescription>
        </Alert>
      )}
      
      {showError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {errorMessage}
          </AlertDescription>
        </Alert>
      )}
      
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
      
      <div>
        <Button 
          type="button" 
          onClick={handleAddVariant}
          className="w-full sm:w-auto"
        >
          {editIndex !== null ? 'Update Variant' : 'Add Variant'}
        </Button>
        
        {editIndex !== null && (
          <Button 
            type="button" 
            variant="outline" 
            onClick={resetForm} 
            className="ml-2 w-full sm:w-auto mt-2 sm:mt-0"
          >
            Cancel
          </Button>
        )}
      </div>
      
      {variants.length > 0 && (
        <div className="rounded-md border mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Color</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Additional Price</TableHead>
                <TableHead>Image</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {variants.map((v, i) => (
                <TableRow key={i}>
                  <TableCell>{v.color}</TableCell>
                  <TableCell>{v.size}</TableCell>
                  <TableCell>{v.stock}</TableCell>
                  <TableCell>₹{v.additionalPrice}</TableCell>
                  <TableCell>
                    {v.imageUrl ? (
                      <img 
                        src={v.imageUrl} 
                        alt={`${v.color} ${v.size}`} 
                        className="h-10 w-10 object-cover rounded-sm"
                      />
                    ) : (
                      <div className="h-10 w-10 bg-gray-100 rounded-sm flex items-center justify-center">
                        <Image className="h-4 w-4 text-gray-400" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditVariant(i)}
                      className="h-8 w-8 p-0 mr-2"
                      title="Edit variant"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteVariant(i)}
                      className="h-8 w-8 p-0"
                      title="Delete variant"
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={6}>
                  Total Variants: {variants.length}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      )}
    </div>
  );
};

export default VariantsForm;
