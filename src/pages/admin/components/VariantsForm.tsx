
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { ProductVariant } from '@/types';
import VariantFormFields from './variants/VariantFormFields';
import VariantsList from './variants/VariantsList';

interface VariantsFormProps {
  variants: ProductVariant[];
  setVariants: React.Dispatch<React.SetStateAction<ProductVariant[]>>;
}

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
    
    const isDuplicate = variants.some((v, index) => {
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
      setVariants(prev => 
        prev.map((v, i) => i === editIndex ? variant : v)
      );
      toast.success('Variant updated');
    } else {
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
      
      if (editIndex === index) {
        resetForm();
      }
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
      
      <VariantFormFields 
        variant={variant}
        setVariant={setVariant}
        setShowError={setShowError}
      />
      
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
        <VariantsList
          variants={variants}
          onEdit={handleEditVariant}
          onDelete={handleDeleteVariant}
        />
      )}
    </div>
  );
};

export default VariantsForm;
