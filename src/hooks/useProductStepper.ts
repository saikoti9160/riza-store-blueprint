
import { useState } from 'react';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from '@/lib/firebase';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { ProductBasicInfo, ProductVariant } from '@/types';

interface UseProductStepperProps {
  editingProduct?: any;
  onClose: () => void;
}

export const useProductStepper = ({ editingProduct, onClose }: UseProductStepperProps) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('step1');
  const [isLoading, setIsLoading] = useState(false);

  const validateStep1 = (basicInfo: ProductBasicInfo) => {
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

  const validateStep2 = (variants: ProductVariant[]) => {
    if (variants.length === 0) {
      toast.error("Please add at least one variant");
      return false;
    }
    return true;
  };

  const handleNext = (basicInfo: ProductBasicInfo) => {
    if (currentStep === 'step1') {
      if (validateStep1(basicInfo)) {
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

  const handleSave = async (basicInfo: ProductBasicInfo, variants: ProductVariant[]) => {
    if (!validateStep2(variants)) {
      return;
    }

    try {
      setIsLoading(true);
      
      let thumbnailUrl = basicInfo.thumbnailUrl;
      if (basicInfo.thumbnailImage) {
        thumbnailUrl = await uploadImage(basicInfo.thumbnailImage);
      }

      // Process variant images
      const updatedVariants = await Promise.all(
        variants.map(async (variant) => {
          let variantImageUrl = variant.imageUrl || '';
          
          if (variant.imageFile) {
            variantImageUrl = await uploadImage(variant.imageFile);
          }
          
          return {
            color: variant.color,
            size: variant.size,
            stock: Number(variant.stock),
            additionalPrice: Number(variant.additionalPrice),
            imageUrl: variantImageUrl
          };
        })
      );
      
      // Use the first variant's image as the product's imageUrl if available
      const defaultImageUrl = updatedVariants.length > 0 && updatedVariants[0].imageUrl 
        ? updatedVariants[0].imageUrl 
        : thumbnailUrl;

      const productData = {
        name: basicInfo.name,
        description: basicInfo.description,
        category: basicInfo.category,
        basePrice: basicInfo.basePrice,
        thumbnailUrl: thumbnailUrl,
        imageUrl: defaultImageUrl, // Set the main product image from the first variant or thumbnail
        featured: basicInfo.featured,
        variants: updatedVariants,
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

  return {
    currentStep,
    isLoading,
    handleNext,
    handleBack,
    handleSave,
  };
};
