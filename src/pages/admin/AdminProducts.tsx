
import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';
import { Package, Pencil, Trash } from 'lucide-react';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const productsCollection = collection(db, "products");
      const productsSnapshot = await getDocs(productsCollection);
      if (!productsSnapshot.empty) {
        const productsList = productsSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name,
            price: data.price,
            description: data.description,
            imageUrl: data.imageUrl,
            size: data.size,
            color: data.color,
            featured: data.featured
          };
        });
        setProducts(productsList);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Products Management</h2>
          <p className="text-muted-foreground">Manage and update your product inventory</p>
        </div>
        <Button>Add New Product</Button>
      </div>

      <div className="mb-4 flex gap-4">
        <Input placeholder="Search products..." className="max-w-sm" />
        <Button variant="outline">Search</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-accent">
                  <th className="border px-4 py-2 text-left">Image</th>
                  <th className="border px-4 py-2 text-left">Product</th>
                  <th className="border px-4 py-2 text-left">Price</th>
                  <th className="border px-4 py-2 text-left">Size</th>
                  <th className="border px-4 py-2 text-left">Color</th>
                  <th className="border px-4 py-2 text-left">Featured</th>
                  <th className="border px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-accent/50">
                    <td className="border px-4 py-2">
                      <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded" />
                        ) : (
                          <Package className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </td>
                    <td className="border px-4 py-2">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-xs text-muted-foreground truncate max-w-xs">{product.description}</div>
                      </div>
                    </td>
                    <td className="border px-4 py-2">₹{product.price.toFixed(2)}</td>
                    <td className="border px-4 py-2">{product.size || '-'}</td>
                    <td className="border px-4 py-2">{product.color || '-'}</td>
                    <td className="border px-4 py-2">{product.featured ? 'Yes' : 'No'}</td>
                    <td className="border px-4 py-2">
                      <div className="flex space-x-2">
                        <Button variant="outline" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminProducts;
