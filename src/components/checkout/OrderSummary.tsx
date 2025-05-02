
import { useShippingSettings } from '@/hooks/useShippingSettings';
import { CartItem } from '@/contexts/CartContext';

interface OrderSummaryProps {
  orderItems: any[];
  subtotal: number;
}

export const OrderSummary = ({ orderItems, subtotal }: OrderSummaryProps) => {
  const { calculateShippingFee, settings } = useShippingSettings();
  
  // Calculate shipping fee using the hook
  const shippingFee = calculateShippingFee(subtotal);
  const total = subtotal + shippingFee;
  
  return (
    <div className="bg-riza-beige p-6 rounded-lg h-fit">
      <h2 className="font-playfair text-xl mb-4">Order Summary</h2>
      
      <div className="space-y-4 mb-6">
        {orderItems.map((item, index) => (
          <div key={index} className="flex gap-4 pb-4 border-b">
            <div className="h-20 w-20 flex-shrink-0 bg-white rounded overflow-hidden">
              <img 
                src={item.product.imageUrl || "https://placehold.co/100x100?text=Product"}
                alt={item.product.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-grow">
              <h3 className="font-medium">{item.product.name}</h3>
              <div className="flex justify-between text-sm text-gray-600">
                <p>Qty: {item.quantity}</p>
                <p>₹{(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="space-y-2 text-sm border-b pb-4 mb-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee.toFixed(2)}`}</span>
        </div>
      </div>
      
      <div className="flex justify-between font-medium text-lg">
        <span>Total</span>
        <span>₹{total.toFixed(2)}</span>
      </div>
      
      {subtotal < settings.freeShippingThreshold && (
        <p className="mt-4 text-sm text-green-700">
          Add ₹{(settings.freeShippingThreshold - subtotal).toFixed(2)} more to get free shipping!
        </p>
      )}
    </div>
  );
};
