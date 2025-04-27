
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Printer } from "lucide-react";
import { Product } from "@/types";
import GenericTable from "@/components/GenericTable";

interface ProductListProps {
  products: Product[];
  onDeleteProduct: (id: string) => void;
  onEditProduct: (product: Product) => void;
  isLoading?: boolean;
}

const ProductList: React.FC<ProductListProps> = ({ products, onDeleteProduct, onEditProduct, isLoading }) => {
  const columns = [
    {
      key: 'thumbnailUrl',
      label: 'Image',
      render: (value: string, row: Product) => (
        <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
          {value ? (
            <img
              src={value}
              alt={row.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
        </div>
      )
    },
    {
      key: 'name',
      label: 'Name',
      sortable: true
    },
    {
      key: 'basePrice',
      label: 'Price',
      sortable: true,
      render: (value: number) => (
        typeof value === 'number' ? `₹${value.toFixed(2)}` : 'N/A'
      )
    },
    {
      key: 'variants',
      label: 'Stock',
      render: (variants: any[]) => (
        <span className={`${
          (variants?.[0]?.stock ?? 0) > 10 
            ? "text-green-600"
            : (variants?.[0]?.stock ?? 0) > 0 
              ? "text-amber-600" 
              : "text-red-600"
        }`}>
          {variants?.[0]?.stock ?? 0}
        </span>
      )
    },
    {
      key: 'id',
      label: 'Actions',
      render: (id: string, product: Product) => (
        <div className="flex justify-end gap-2">
          <Link to={`/admin/products/print/${id}`}>
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 w-8 p-0"
            >
              <Printer className="h-4 w-4" />
              <span className="sr-only">Print</span>
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onEditProduct(product);
            }}
            className="h-8 w-8 p-0"
          >
            <Pencil className="h-4 w-4" />
            <span className="sr-only">Edit</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onDeleteProduct(id);
            }}
            className="h-8 w-8 p-0 text-red-500 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Delete</span>
          </Button>
        </div>
      )
    }
  ];

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array(3).fill(null).map((_, i) => (
          <div key={i} className="bg-gray-100 h-16 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <GenericTable 
        data={products}
        columns={columns}
      />
    </div>
  );
};

export default ProductList;
