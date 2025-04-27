
import React, { useState } from 'react';
import { useMasterData } from '@/contexts/MasterDataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Edit, Trash, Plus } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { MasterDataCategory } from '@/types';

const CategoryManager = () => {
  const { masterData, addCategory, updateCategory, deleteCategory } = useMasterData();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [active, setActive] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingId) {
        await updateCategory({
          id: editingId,
          name,
          slug,
          active
        });
        toast.success('Category updated successfully');
      } else {
        await addCategory({
          name,
          slug,
          active
        });
        toast.success('Category added successfully');
      }
      
      resetForm();
    } catch (error) {
      toast.error('An error occurred while saving the category');
      console.error(error);
    }
  };

  const handleEdit = (category: MasterDataCategory) => {
    setName(category.name);
    setSlug(category.slug);
    setActive(category.active);
    setEditingId(category.id);
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteCategory(id);
        toast.success('Category deleted successfully');
      } catch (error) {
        toast.error('An error occurred while deleting the category');
      }
    }
  };

  const resetForm = () => {
    setName('');
    setSlug('');
    setActive(true);
    setEditingId(null);
    setIsEditing(false);
  };

  const generateSlug = (inputName: string) => {
    return inputName
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '');
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setName(newName);
    setSlug(generateSlug(newName));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Category Name</label>
                <Input
                  id="name"
                  value={name}
                  onChange={handleNameChange}
                  placeholder="Enter category name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="slug" className="text-sm font-medium">Slug</label>
                <Input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="category-slug"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="active" className="text-sm font-medium">Active</label>
                <div className="flex items-center space-x-2 pt-2">
                  <Switch 
                    id="active" 
                    checked={active} 
                    onCheckedChange={setActive} 
                  />
                  <span>{active ? 'Active' : 'Inactive'}</span>
                </div>
              </div>
              
              <div className="sm:col-span-3 flex justify-end gap-2 pt-4">
                {isEditing && (
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Cancel
                  </Button>
                )}
                <Button type="submit">
                  {isEditing ? 'Update Category' : 'Add Category'}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {masterData.categories.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-4">
                  No categories found
                </TableCell>
              </TableRow>
            )}
            {masterData.categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>{category.name}</TableCell>
                <TableCell>{category.slug}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    category.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {category.active ? 'Active' : 'Inactive'}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(category)}
                    className="h-8 w-8 p-0 mr-2"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(category.id)}
                    className="h-8 w-8 p-0"
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CategoryManager;
