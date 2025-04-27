
import React from 'react';
import { Order } from '@/types';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface OrderDetailsProps {
  order: Order;
  onClose: () => void;
  onStatusUpdate: (orderId: string, status: string) => void;
  onPrint: () => void;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({
  order,
  onClose,
  onStatusUpdate,
  onPrint
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-accent/30 p-4 rounded-lg">
          <h3 className="font-medium mb-2">Order Information</h3>
          <p className="text-sm mb-1"><span className="font-medium">Order ID:</span> {order.id}</p>
          <p className="text-sm mb-1">
            <span className="font-medium">Date:</span> {new Date(order.createdAt).toLocaleDateString()}
          </p>
          <p className="text-sm mb-1"><span className="font-medium">Total:</span> ₹{order.total.toFixed(2)}</p>
          <p className="text-sm mb-1">
            <span className="font-medium">Status:</span> 
            <span className={`ml-1 px-2 py-1 rounded text-xs ${
              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
              order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
              order.status === 'delivered' ? 'bg-green-100 text-green-800' :
              order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {order.status}
            </span>
          </p>
        </div>
        
        <div className="bg-accent/30 p-4 rounded-lg">
          <h3 className="font-medium mb-2">Customer Information</h3>
          <p className="text-sm mb-1"><span className="font-medium">ID:</span> {order.userId}</p>
          {order.shippingDetails && (
            <>
              <p className="text-sm mb-1"><span className="font-medium">Name:</span> {order.shippingDetails.name || 'N/A'}</p>
              <p className="text-sm mb-1"><span className="font-medium">Email:</span> {order.shippingDetails.email || 'N/A'}</p>
              <p className="text-sm mb-1"><span className="font-medium">Phone:</span> {order.shippingDetails.phone || 'N/A'}</p>
            </>
          )}
          <p className="text-sm mb-1"><span className="font-medium">Payment:</span> {order.paymentMethod}</p>
        </div>
        
        <div className="bg-accent/30 p-4 rounded-lg">
          <h3 className="font-medium mb-2">Shipping Address</h3>
          {order.shippingDetails ? (
            <div className="text-sm">
              <p className="mb-1">{order.shippingDetails.address || 'N/A'}</p>
              <p className="mb-1">{order.shippingDetails.city || 'N/A'}, {order.shippingDetails.state || 'N/A'}</p>
              <p className="mb-1">{order.shippingDetails.zip || 'N/A'}</p>
            </div>
          ) : order.address ? (
            <div className="text-sm">
              <p className="mb-1">{order.address.street || 'N/A'}</p>
              <p className="mb-1">{order.address.city || 'N/A'}, {order.address.state || 'N/A'}</p>
              <p className="mb-1">{order.address.zip || 'N/A'}</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No address provided</p>
          )}
        </div>
      </div>
      
      <div>
        <h3 className="font-medium mb-3">Order Items</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.products.map((product, index) => (
              <TableRow key={index}>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.quantity}</TableCell>
                <TableCell>₹{product.price.toFixed(2)}</TableCell>
                <TableCell className="text-right">₹{(product.price * product.quantity).toFixed(2)}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell colSpan={3} className="text-right font-medium">Total</TableCell>
              <TableCell className="text-right font-bold">₹{order.total.toFixed(2)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-medium mb-3">Update Status</h3>
          <Select
            defaultValue={order.status}
            onValueChange={(value) => onStatusUpdate(order.id, value)}
          >
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
          >
            Back to List
          </Button>
          <Button
            onClick={onPrint}
            size="sm"
            className="bg-riza-green hover:bg-riza-green/90 text-white flex items-center"
          >
            <Printer className="mr-2 h-4 w-4" />
            Print Order
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
