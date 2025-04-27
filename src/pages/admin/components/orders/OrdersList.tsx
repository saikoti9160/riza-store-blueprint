
import React from 'react';
import { Order } from '@/types';
import GenericTable from '@/components/GenericTable';
import { SortConfig } from '@/lib/sorting';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface OrdersListProps {
  orders: Order[];
  onSort: (config: SortConfig) => void;
  sortConfig: SortConfig;
  onRowClick: (order: Order) => void;
  onStatusUpdate: (orderId: string, newStatus: string) => void;
}

const OrdersList: React.FC<OrdersListProps> = ({
  orders,
  onSort,
  sortConfig,
  onRowClick,
  onStatusUpdate
}) => {
  const columns = [
    {
      key: 'id',
      label: 'Order ID',
      sortable: true,
      render: (value: string) => value.substring(0, 8)
    },
    {
      key: 'createdAt',
      label: 'Date',
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString()
    },
    {
      key: 'userId',
      label: 'Customer',
      sortable: true,
      render: (value: string, row: Order) => row.shippingDetails?.name || value
    },
    {
      key: 'total',
      label: 'Total',
      sortable: true,
      render: (value: number) => `₹${value.toFixed(2)}`
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <span className={`px-2 py-1 rounded text-xs ${
          value === 'pending' ? 'bg-yellow-100 text-yellow-800' :
          value === 'shipped' ? 'bg-blue-100 text-blue-800' :
          value === 'delivered' ? 'bg-green-100 text-green-800' :
          value === 'cancelled' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'paymentMethod',
      label: 'Payment',
      sortable: true
    },
    {
      key: 'actions', // Changed key from 'status' to 'actions' to fix duplication
      label: 'Actions',
      render: (value: string, row: Order) => (
        <div onClick={(e: React.MouseEvent) => e.stopPropagation()}>
          <Select
            defaultValue={row.status} // Using row.status instead of value
            onValueChange={(newValue) => onStatusUpdate(row.id, newValue)}
          >
            <SelectTrigger className="w-[130px]">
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
      )
    }
  ];

  return (
    <GenericTable 
      data={orders}
      columns={columns}
      onSort={onSort}
      sortConfig={sortConfig}
      onRowClick={onRowClick}
    />
  );
};

export default OrdersList;
