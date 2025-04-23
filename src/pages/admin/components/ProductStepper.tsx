
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import BasicInfoForm from './BasicInfoForm';
import VariantsForm from './VariantsForm';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from '@/lib/firebase';
import { ProductCategory } from '../../../types';

interface ProductStepperProps {
  editingProduct?: any;
  onClose: () => void;
}

export interface ProductBasicInfo {
  name: string;
  description: string;
  category: ProductCategory;
  basePrice: number;
  thumbnailImage: File | null;
  thumbnailUrl: string;
  featured: boolean;
}

export interface ProductVariant {
  id?: string;
  color: string;
  size: string;
  stock: number;
  additionalPrice: number;
  imageUrl?: string;
}

const initialBasicInfo: ProductBasicInfo = {
  name: '',
  description: '',
  category: 'clothing',
  basePrice: 0,
  thumbnailImage: null,
  thumbnailUrl: '',
  featured: false
};

const ProductStepper: React.FC<ProductStepperProps> = ({ editingProduct, onClose }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('step1');
  const [isLoading, setIsLoading] = useState(false);
  const [basicInfo, setBasicInfo] = useState<ProductBasicInfo>(
    editingProduct ? {
      name: editingProduct.name || '',
      description: editingProduct.description || '',
      category: editingProduct.category || 'clothing',
      basePrice: editingProduct.basePrice || 0,
      thumbnailImage: null,
      thumbnailUrl: editingProduct.thumbnailUrl || '',
      featured: editingProduct.featured || false
    } : initialBasicInfo
  );
  const [variants, setVariants] = useState<ProductVariant[]>(
    editingProduct?.variants || []
  );
  
  const validateStep1 = () => {
    if (!basicInfo.name) {
      toast.error("Please enter a product name");
      return false;
    }
    if (!basicInfo.description) {
      toast.error("Please enter a product description");
      return false;
    }
    if (!basicInfo.category) {
      toast.error("Please select a product category");
      return false;
    }
    if (basicInfo.basePrice <= 0) {
      toast.error("Base price must be greater than zero");
      return false;
    }
    if (!basicInfo.thumbnailImage && !basicInfo.thumbnailUrl) {
      toast.error("Please upload a thumbnail image");
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (variants.length === 0) {
      toast.error("Please add at least one variant");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (currentStep === 'step1') {
      if (validateStep1()) {
        setCurrentStep('step2');
      }
    }
  };

  const handleBack = () => {
    setCurrentStep('step1');
  };

  const uploadImage = async (file: File) => {
    const imgRef = ref(storage, `product-images/${Date.now()}-${file.name}`);
    await uploadBytes(imgRef, file);
    return getDownloadURL(imgRef);
  };

  const handleSave = async () => {
    if (!validateStep2()) {
      return;
    }

    try {
      setIsLoading(true);
      
      let thumbnailUrl = basicInfo.thumbnailUrl;
      if (basicInfo.thumbnailImage) {
        thumbnailUrl = await uploadImage(basicInfo.thumbnailImage);
      }

      const productData = {
        name: basicInfo.name,
        description: basicInfo.description,
        category: basicInfo.category,
        basePrice: basicInfo.basePrice,
        thumbnailUrl: thumbnailUrl,
        featured: basicInfo.featured,
        variants: variants.map(variant => ({
          color: variant.color,
          size: variant.size,
          stock: Number(variant.stock),
          additionalPrice: Number(variant.additionalPrice),
          imageUrl: variant.imageUrl || ''
        })),
        createdAt: new Date().toISOString(),
      };

      if (editingProduct) {
        const productRef = doc(db, "products", editingProduct.id);
        await updateDoc(productRef, productData);
        toast.success("Product updated successfully");
      } else {
        await addDoc(collection(db, "products"), productData);
        toast.success("Product created successfully");
      }
      
      onClose();
      navigate('/admin/products');
    } catch (error) {
      console.error("Save product failed:", error);
      toast.error("Failed to save product. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Tabs value={currentStep} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="step1" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" disabled>
            <div className="flex items-center">
              <div className="w-6 h-6 rounded-full bg-muted-foreground/20 flex items-center justify-center mr-2">
                {currentStep !== 'step1' ? <Check className="w-4 h-4 text-primary" /> : <span>1</span>}
              </div>
              Basic Information
            </div>
          </TabsTrigger>
          <TabsTrigger value="step2" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" disabled>
            <div className="flex items-center">
              <div className="w-6 h-6 rounded-full bg-muted-foreground/20 flex items-center justify-center mr-2">
                <span>2</span>
              </div>
              Variants
            </div>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="step1" className="space-y-4 mt-4">
          <BasicInfoForm 
            basicInfo={basicInfo} 
            setBasicInfo={setBasicInfo} 
          />
        </TabsContent>

        <TabsContent value="step2" className="space-y-4 mt-4">
          <VariantsForm 
            variants={variants} 
            setVariants={setVariants} 
          />
        </TabsContent>
      </Tabs>

      <div className="flex justify-between mt-8">
        {currentStep === 'step2' ? (
          <Button 
            type="button" 
            variant="outline" 
            onClick={handleBack}
            className="flex items-center"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        ) : (
          <div></div>
        )}

        {currentStep === 'step1' ? (
          <Button 
            type="button" 
            onClick={handleNext}
            className="flex items-center"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button 
            type="button" 
            onClick={handleSave}
            disabled={isLoading}
            className="flex items-center"
          >
            {isLoading ? 'Saving...' : 'Save Product'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProductStepper;
