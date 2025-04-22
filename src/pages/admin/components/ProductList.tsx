
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pencil, Trash, Image } from "lucide-react";
import { ProductVariant } from "./VariantForm";

interface Product {
  id: string;
  name: string;
  description: string;
  featured: boolean;
  createdBy: string;
  createdAt: string;
  variants: ProductVariant[];
}

interface ProductListProps {
  products: Product[];
  handleOpenDialog: (p?: Product) => void;
  handleDelete: (id: string) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, handleOpenDialog, handleDelete }) => (
  <Card>
    <CardHeader>
      <CardTitle>Product Inventory</CardTitle>
    </CardHeader>
    <CardContent>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Image</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Color</TableHead>
            <TableHead>Featured</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <div className="flex -space-x-1">
                  {product.variants && product.variants.length > 0 ? (
                    product.variants.slice(0, 2).map((variant, i) => (
                      <img key={i} src={variant.imageUrl || ''} alt="" className="w-9 h-9 rounded bg-gray-100 border object-cover" />
                    ))
                  ) : (
                    <Image className="h-5 w-5 text-gray-400" />
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <span className="font-medium">{product.name}</span>
                  <div className="text-xs text-muted-foreground truncate max-w-xs">{product.description}</div>
                </div>
              </TableCell>
              <TableCell>
                {product.variants && product.variants[0]?.price ? `₹${product.variants[0].price.toFixed(2)}` : '-'}
              </TableCell>
              <TableCell>
                {product.variants ? Array.from(new Set(product.variants.map(v => v.size))).join(', ') : '-'}
              </TableCell>
              <TableCell>
                {product.variants ? Array.from(new Set(product.variants.map(v => v.color))).join(', ') : '-'}
              </TableCell>
              <TableCell>
                {product.featured ? 'Yes' : 'No'}
              </TableCell>
              <TableCell>
                <div className="flex space-x-2">
                  <Button variant="outline" size="icon" onClick={() => handleOpenDialog(product)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => handleDelete(product.id)}>
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </CardContent>
  </Card>
);

export default ProductList;
