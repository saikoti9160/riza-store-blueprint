
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pencil, Trash, Image } from "lucide-react";
import { ProductVariant } from "./VariantForm";
import { useIsMobile } from "@/hooks/use-mobile";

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

const ProductList: React.FC<ProductListProps> = ({ products, handleOpenDialog, handleDelete }) => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Product Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex -space-x-1">
                    {product.variants && product.variants.length > 0 ? (
                      product.variants.slice(0, 2).map((variant, i) => (
                        <img key={i} src={variant.imageUrl || ''} alt="" className="w-9 h-9 rounded-full bg-gray-100 border object-cover" />
                      ))
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                        <Image className="h-4 w-4 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium">{product.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">{product.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 text-sm gap-y-1 mb-3">
                  <div className="text-muted-foreground">Price:</div>
                  <div>{product.variants && product.variants[0]?.price ? `₹${product.variants[0].price.toFixed(2)}` : '-'}</div>
                  
                  <div className="text-muted-foreground">Sizes:</div>
                  <div>{product.variants ? Array.from(new Set(product.variants.map(v => v.size))).join(', ') : '-'}</div>
                  
                  <div className="text-muted-foreground">Colors:</div>
                  <div>{product.variants ? Array.from(new Set(product.variants.map(v => v.color))).join(', ') : '-'}</div>
                  
                  <div className="text-muted-foreground">Featured:</div>
                  <div>{product.featured ? 'Yes' : 'No'}</div>
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleOpenDialog(product)}>
                    <Pencil className="h-4 w-4" />
                    <span className="ml-2">Edit</span>
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(product.id)}>
                    <Trash className="h-4 w-4" />
                    <span className="ml-2">Delete</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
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
};

export default ProductList;
