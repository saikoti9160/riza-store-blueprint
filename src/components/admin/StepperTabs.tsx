
import React from 'react';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Check } from 'lucide-react';

interface StepperTabsProps {
  currentStep: string;
}

const StepperTabs: React.FC<StepperTabsProps> = ({ currentStep }) => {
  return (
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
  );
};

export default StepperTabs;

