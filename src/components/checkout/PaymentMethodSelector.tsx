
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface PaymentMethodSelectorProps {
  paymentMethod: string;
  setPaymentMethod: (value: string) => void;
}

export const PaymentMethodSelector = ({
  paymentMethod,
  setPaymentMethod
}: PaymentMethodSelectorProps) => {
  return (
    <div className="bg-riza-beige p-6 rounded-lg">
      <h2 className="font-playfair text-xl mb-4">Payment Method</h2>
      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
        <div className="flex items-center space-x-2 mb-2">
          <RadioGroupItem value="cod" id="cod" />
          <Label htmlFor="cod">Cash on Delivery</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="online" id="online" disabled />
          <Label htmlFor="online" className="text-gray-500">Online Payment (Coming Soon)</Label>
        </div>
      </RadioGroup>
      
      {paymentMethod === 'online' && (
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md text-sm">
          <p>Online payment integration is coming soon. For now, please use Cash on Delivery.</p>
        </div>
      )}
    </div>
  );
};
