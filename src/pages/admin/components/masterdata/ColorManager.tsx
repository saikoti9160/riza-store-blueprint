
import React, { useState } from 'react';
import { useMasterData } from '@/contexts/MasterDataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Edit, Trash } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { MasterDataColor } from '@/types';

const ColorManager = () => {
  const { masterData, addColor, updateColor, deleteColor } = useMasterData();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [hexCode, setHexCode] = useState('#000000');
  const [active, setActive] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingId) {
        await updateColor({
          id: editingId,
          name,
          hexCode,
          active
        });
        toast.success('Color updated successfully');
      } else {
        await addColor({
          name,
          hexCode,
          active
        });
        toast.success('Color added successfully');
      }
      
      resetForm();
    } catch (error) {
      toast.error('An error occurred while saving the color');
      console.error(error);
    }
  };

  const handleEdit = (color: MasterDataColor) => {
    setName(color.name);
    setHexCode(color.hexCode);
    setActive(color.active);
    setEditingId(color.id);
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this color?')) {
      try {
        await deleteColor(id);
        toast.success('Color deleted successfully');
      } catch (error) {
        toast.error('An error occurred while deleting the color');
      }
    }
  };

  const resetForm = () => {
    setName('');
    setHexCode('#000000');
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
                <label htmlFor="name" className="text-sm font-medium">Color Name</label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter color name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="hexCode" className="text-sm font-medium">Color Code</label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="hexCode"
                    type="color"
                    value={hexCode}
                    onChange={(e) => setHexCode(e.target.value)}
                    className="w-16 h-10 p-1"
                    required
                  />
                  <Input
                    value={hexCode}
                    onChange={(e) => setHexCode(e.target.value)}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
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
                  {isEditing ? 'Update Color' : 'Add Color'}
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
              <TableHead>Color</TableHead>
              <TableHead>Hex Code</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {masterData.colors.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-4">
                  No colors found
                </TableCell>
              </TableRow>
            )}
            {masterData.colors.map((color) => (
              <TableRow key={color.id}>
                <TableCell>{color.name}</TableCell>
                <TableCell>
                  <div 
                    className="w-8 h-8 rounded border" 
                    style={{ backgroundColor: color.hexCode }}
                  ></div>
                </TableCell>
                <TableCell>{color.hexCode}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    color.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {color.active ? 'Active' : 'Inactive'}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(color)}
                    className="h-8 w-8 p-0 mr-2"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(color.id)}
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

export default ColorManager;
