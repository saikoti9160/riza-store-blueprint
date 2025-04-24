
import React, { useState } from 'react';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import BasicInfoForm from './BasicInfoForm';
import VariantsForm from './VariantsForm';
import StepperTabs from '@/components/admin/StepperTabs';
import StepperNavigation from '@/components/admin/StepperNavigation';
import { useProductStepper } from '@/hooks/useProductStepper';
import { ProductBasicInfo, ProductVariant } from '@/types';

interface ProductStepperProps {
  editingProduct?: any;
  onClose: () => void;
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

  const { 
    currentStep, 
    isLoading, 
    handleNext, 
    handleBack, 
    handleSave 
  } = useProductStepper({ editingProduct, onClose });

  return (
    <div className="w-full">
      <Tabs value={currentStep} className="w-full">
        <StepperTabs currentStep={currentStep} />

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

      <StepperNavigation
        currentStep={currentStep}
        isLoading={isLoading}
        onNext={() => handleNext(basicInfo)}
        onBack={handleBack}
        onSave={() => handleSave(basicInfo, variants)}
      />
    </div>
  );
};

export default ProductStepper;

