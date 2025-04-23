
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Edit, Trash } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Product } from '../../../types';

interface ProductListProps {
  products: Product[];
  isLoading: boolean;
  handleOpenDialog: (product: Product | null) => void;
  handleDelete: (id: string) => void;
}

const ProductList = ({ products, isLoading, handleOpenDialog, handleDelete }: ProductListProps) => {
  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-pulse">Loading products...</div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-8 border rounded-lg">
        <p className="text-muted-foreground">No products found</p>
        <Button 
          variant="outline" 
          className="mt-4"
          onClick={() => handleOpenDialog(null)}
        >
          Add Your First Product
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Base Price</TableHead>
            <TableHead>Variants</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">
                <div className="flex items-center space-x-3">
                  {product.thumbnailUrl && (
                    <img 
                      src={product.thumbnailUrl} 
                      alt={product.name}
                      className="h-10 w-10 rounded object-cover"
                    />
                  )}
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                      {product.description}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="capitalize">
                  {product.category}
                </Badge>
              </TableCell>
              <TableCell>₹{product.basePrice}</TableCell>
              <TableCell>{product.variants?.length || 0}</TableCell>
              <TableCell>
                {product.featured ? 
                  <Badge>Featured</Badge> : 
                  <Badge variant="outline">Standard</Badge>
                }
              </TableCell>
              <TableCell className="text-right space-x-2 whitespace-nowrap">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleOpenDialog(product)}
                  className="h-8 w-8 p-0"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(product.id)}
                  className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                >
                  <Trash className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProductList;
