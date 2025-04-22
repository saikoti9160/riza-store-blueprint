
import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { collection, getDocs, doc, updateDoc, deleteDoc, addDoc } from 'firebase/firestore';
import { db, storage } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { toast } from 'sonner';
import { Plus, Search } from "lucide-react";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import { ProductVariant } from "./components/VariantForm";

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
  const [searchQuery, setSearchQuery] = useState('');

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
    e.stopPropagation();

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
    if (window.confirm("Are you sure you want to delete this product?")) {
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

  const filteredProducts = searchQuery 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-xl font-semibold">Products Management</h2>
          <p className="text-muted-foreground">Manage and update your product inventory</p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Product
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search products..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} 
          />
        </div>
      </div>

      <ProductList
        products={filteredProducts}
        handleOpenDialog={handleOpenDialog}
        handleDelete={handleDelete}
      />

      <ProductForm
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editingProduct={editingProduct}
        formData={formData}
        setFormData={setFormData}
        variants={variants}
        setVariants={setVariants}
        variantForm={variantForm}
        setVariantForm={setVariantForm}
        variantEditIndex={variantEditIndex}
        setVariantEditIndex={setVariantEditIndex}
        handleAddOrEditVariant={handleAddOrEditVariant}
        handleEditVariant={handleEditVariant}
        handleDeleteVariant={handleDeleteVariant}
        handleSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </AdminLayout>
  );
};

export default AdminProducts;
