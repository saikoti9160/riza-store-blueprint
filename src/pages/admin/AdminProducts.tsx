
import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { collection, getDocs, doc, updateDoc, deleteDoc, addDoc } from 'firebase/firestore';
import { db, storage } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { toast } from 'sonner';
import { Plus, Pencil, Trash, Search, Image, PaintBucket, Square } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ProductVariant {
  color: string;
  size: string;
  price: number;
  stock: number;
  imageUrl?: string;
}
interface Product {
  id: string;
  name: string;
  description: string;
  featured: boolean;
  createdBy: string;
  createdAt: string;
  variants: ProductVariant[];
}

const AdminProducts = () => {
  const { currentUser } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    featured: false
  });
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [variantForm, setVariantForm] = useState({
    color: '',
    size: '',
    price: '',
    stock: '',
    imageFile: null as File | null,
    imageUrl: ''
  });
  const [variantEditIndex, setVariantEditIndex] = useState<number | null>(null);

  const resetForms = () => {
    setFormData({ name: '', description: '', featured: false });
    setVariants([]);
    setVariantForm({ color: '', size: '', price: '', stock: '', imageFile: null, imageUrl: '' });
    setVariantEditIndex(null);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const productsCollection = collection(db, "products");
      const productsSnapshot = await getDocs(productsCollection);
      const productsList = productsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
      setProducts(productsList);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenDialog = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        featured: product.featured
      });
      setVariants(product.variants);
    } else {
      setEditingProduct(null);
      resetForms();
    }
    setIsDialogOpen(true);
  };

  const uploadImage = async (file: File) => {
    const imgRef = ref(storage, `product-images/${Date.now()}-${file.name}`);
    await uploadBytes(imgRef, file);
    return getDownloadURL(imgRef);
  };

  const handleAddOrEditVariant = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent event bubbling to parent form
    
    let url = variantForm.imageUrl;
    if (variantForm.imageFile) {
      try {
        url = await uploadImage(variantForm.imageFile);
      } catch (error) {
        toast.error("Image upload failed.");
        return;
      }
    }
    const newVariant: ProductVariant = {
      color: variantForm.color,
      size: variantForm.size,
      price: Number(variantForm.price),
      stock: Number(variantForm.stock),
      imageUrl: url
    };
    if (variantEditIndex !== null) {
      setVariants(
        variants.map((v, i) => (i === variantEditIndex ? newVariant : v))
      );
    } else {
      setVariants([...variants, newVariant]);
    }
    setVariantForm({ color: '', size: '', price: '', stock: '', imageFile: null, imageUrl: '' });
    setVariantEditIndex(null);
  };

  const handleEditVariant = (index: number) => {
    const v = variants[index];
    setVariantForm({
      color: v.color || '',
      size: v.size || '',
      price: (v.price || '').toString(),
      stock: (v.stock || '').toString(),
      imageFile: null,
      imageUrl: v.imageUrl || ''
    });
    setVariantEditIndex(index);
  };

  const handleDeleteVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      toast.error("You must be logged in");
      return;
    }
    if (!formData.name || !formData.description || variants.length === 0) {
      toast.error("Fill out all fields and add at least one variant");
      return;
    }
    try {
      setIsLoading(true);
      const productData: Omit<Product, "id"> = {
        name: formData.name,
        description: formData.description,
        featured: formData.featured,
        createdBy: currentUser.uid,
        createdAt: new Date().toISOString(),
        variants
      };
      if (editingProduct) {
        const productRef = doc(db, "products", editingProduct.id);
        await updateDoc(productRef, productData);
        toast.success("Product updated");
      } else {
        await addDoc(collection(db, "products"), productData);
        toast.success("Product created");
      }
      setIsDialogOpen(false);
      resetForms();
      fetchProducts();
    } catch (error) {
      console.error("Save product failed:", error);
      toast.error("Failed to save product.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (productId: string) => {
    if (window.confirm("Are you sure?")) {
      try {
        setIsLoading(true);
        await deleteDoc(doc(db, "products", productId));
        toast.success("Product deleted");
        fetchProducts();
      } catch (error) {
        console.error("Delete failed:", error);
        toast.error("Delete failed");
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Products Management</h2>
          <p className="text-muted-foreground">Manage and update your product inventory</p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Product
        </Button>
      </div>

      <div className="mb-4 flex gap-4">
        <Input placeholder="Search products..." className="max-w-sm" />
        <Button variant="outline">
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>
      </div>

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
                      {product.variants.length > 0 ? (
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
                    {product.variants[0]?.price ? `₹${product.variants[0].price.toFixed(2)}` : '-'}
                  </TableCell>
                  <TableCell>
                    {Array.from(new Set(product.variants.map(v => v.size))).join(', ')}
                  </TableCell>
                  <TableCell>
                    {Array.from(new Set(product.variants.map(v => v.color))).join(', ')}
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

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={e => setFormData({ ...formData, featured: e.target.checked })}
              />
              <Label htmlFor="featured">Featured</Label>
            </div>
            <div className="py-3 border-t mt-2">
              <h4 className="font-semibold mb-1">Variants (Color, Size, Price, Stock, Image)</h4>
              <div className="space-y-2 mb-2">
                {variants.length === 0 && (
                  <span className="block text-xs text-muted-foreground">No variants yet.</span>
                )}
                {variants.map((v, i) => (
                  <div key={i} className="flex items-center gap-2 border rounded px-2 py-1 bg-muted/30">
                    <div className="flex gap-1 items-center">
                      <Square style={{ color: v.color || "#bbb" }} className="w-6 h-6 border rounded" />
                      <span className="font-medium capitalize">{v.color}</span>
                      <span className="font-medium">{v.size}</span>
                      <span className="text-xs opacity-60">₹{v.price}/ea</span>
                      <span className="text-xs opacity-80">Stock: {v.stock}</span>
                    </div>
                    <div>
                      <img src={v.imageUrl || ""} alt="" className="w-8 h-8 border rounded object-cover" />
                    </div>
                    <Button size="icon" variant="ghost" type="button" onClick={() => handleEditVariant(i)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" type="button" onClick={() => handleDeleteVariant(i)}><Trash className="h-4 w-4" /></Button>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 items-center">
                <div className="flex items-center">
                  <Label htmlFor="varColor" className="mr-1">Color</Label>
                  <Input id="varColor" value={variantForm.color} onChange={e => setVariantForm({ ...variantForm, color: e.target.value })} required minLength={1} maxLength={20} className="w-auto" />
                </div>
                <div className="flex items-center">
                  <Label htmlFor="varSize" className="mr-1">Size</Label>
                  <Input id="varSize" value={variantForm.size} onChange={e => setVariantForm({ ...variantForm, size: e.target.value })} required minLength={1} maxLength={16} className="w-auto" />
                </div>
                <div className="flex items-center">
                  <Label htmlFor="varPrice" className="mr-1">Price (INR)</Label>
                  <Input id="varPrice" type="number" min="1" step="1" value={variantForm.price} onChange={e => setVariantForm({ ...variantForm, price: e.target.value })} required className="w-auto" />
                </div>
                <div className="flex items-center">
                  <Label htmlFor="varStock" className="mr-1">Stock</Label>
                  <Input id="varStock" type="number" min="0" step="1" value={variantForm.stock} onChange={e => setVariantForm({ ...variantForm, stock: e.target.value })} required className="w-auto" />
                </div>
                <div className="flex items-center">
                  <Label className="mr-1" htmlFor="varImg">Image</Label>
                  <Input id="varImg" type="file" accept="image/*"
                    onChange={e => setVariantForm({
                      ...variantForm,
                      imageFile: e.target.files ? e.target.files[0] : null
                    })} className="w-auto" />
                  {variantForm.imageFile && (
                    <span className="ml-1 text-xs text-muted-foreground">Selected: {variantForm.imageFile.name}</span>
                  )}
                </div>
                <div>
                  <Button size="sm" className="mt-1" type="button" onClick={handleAddOrEditVariant}>
                    {variantEditIndex !== null ? "Update Variant" : "Add Variant"}
                  </Button>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" type="button" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Saving...' : editingProduct ? 'Update Product' : 'Create Product'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default AdminProducts;
