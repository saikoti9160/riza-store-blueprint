
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface StepperNavigationProps {
  currentStep: string;
  isLoading: boolean;
  onNext: () => void;
  onBack: () => void;
  onSave: () => void;
}

const StepperNavigation: React.FC<StepperNavigationProps> = ({
  currentStep,
  isLoading,
  onNext,
  onBack,
  onSave,
}) => {
  return (
    <div className="flex justify-between mt-8">
      {currentStep === 'step2' ? (
        <Button 
          type="button" 
          variant="outline" 
          onClick={onBack}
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
          onClick={onNext}
          className="flex items-center"
        >
          Next
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      ) : (
        <Button 
          type="button" 
          onClick={onSave}
          disabled={isLoading}
          className="flex items-center"
        >
          {isLoading ? 'Saving...' : 'Save Product'}
        </Button>
      )}
    </div>
  );
};

export default StepperNavigation;

