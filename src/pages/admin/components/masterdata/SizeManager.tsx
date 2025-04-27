
import React, { useState } from 'react';
import { useMasterData } from '@/contexts/MasterDataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Edit, Trash } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { MasterDataSize } from '@/types';

const SizeManager = () => {
  const { masterData, addSize, updateSize, deleteSize } = useMasterData();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [sortOrder, setSortOrder] = useState(0);
  const [active, setActive] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingId) {
        await updateSize({
          id: editingId,
          name,
          sortOrder,
          active
        });
        toast.success('Size updated successfully');
      } else {
        await addSize({
          name,
          sortOrder,
          active
        });
        toast.success('Size added successfully');
      }
      
      resetForm();
    } catch (error) {
      toast.error('An error occurred while saving the size');
      console.error(error);
    }
  };

  const handleEdit = (size: MasterDataSize) => {
    setName(size.name);
    setSortOrder(size.sortOrder);
    setActive(size.active);
    setEditingId(size.id);
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this size?')) {
      try {
        await deleteSize(id);
        toast.success('Size deleted successfully');
      } catch (error) {
        toast.error('An error occurred while deleting the size');
      }
    }
  };

  const resetForm = () => {
    setName('');
    setSortOrder(0);
    setActive(true);
    setEditingId(null);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Size Name</label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter size name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="sortOrder" className="text-sm font-medium">Sort Order</label>
                <Input
                  id="sortOrder"
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(parseInt(e.target.value) || 0)}
                  placeholder="0"
                  min="0"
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
                  {isEditing ? 'Update Size' : 'Add Size'}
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
              <TableHead>Sort Order</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {masterData.sizes.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-4">
                  No sizes found
                </TableCell>
              </TableRow>
            )}
            {masterData.sizes
              .sort((a, b) => a.sortOrder - b.sortOrder)
              .map((size) => (
                <TableRow key={size.id}>
                  <TableCell>{size.name}</TableCell>
                  <TableCell>{size.sortOrder}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      size.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {size.active ? 'Active' : 'Inactive'}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(size)}
                      className="h-8 w-8 p-0 mr-2"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(size.id)}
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

export default SizeManager;
