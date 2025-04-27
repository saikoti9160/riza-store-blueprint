
import React from 'react';
import { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Edit, Trash, Image } from 'lucide-react';
import { ProductVariant } from '@/types';

interface VariantsListProps {
  variants: ProductVariant[];
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
}

const VariantsList = ({ variants, onEdit, onDelete }: VariantsListProps) => {
  return (
    <div className="rounded-md border mt-6">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Color</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Additional Price</TableHead>
            <TableHead>Image</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {variants.map((v, i) => (
            <TableRow key={i}>
              <TableCell>{v.color}</TableCell>
              <TableCell>{v.size}</TableCell>
              <TableCell>{v.stock}</TableCell>
              <TableCell>₹{v.additionalPrice}</TableCell>
              <TableCell>
                {v.imageUrl ? (
                  <img 
                    src={v.imageUrl} 
                    alt={`${v.color} ${v.size}`} 
                    className="h-10 w-10 object-cover rounded-sm"
                  />
                ) : (
                  <div className="h-10 w-10 bg-gray-100 rounded-sm flex items-center justify-center">
                    <Image className="h-4 w-4 text-gray-400" />
                  </div>
                )}
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(i)}
                  className="h-8 w-8 p-0 mr-2"
                  title="Edit variant"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(i)}
                  className="h-8 w-8 p-0"
                  title="Delete variant"
                >
                  <Trash className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={6}>
              Total Variants: {variants.length}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default VariantsList;
