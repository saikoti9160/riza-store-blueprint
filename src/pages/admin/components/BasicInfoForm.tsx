
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ProductBasicInfo } from './ProductStepper';
import { ProductCategory } from '../../../types';

interface BasicInfoFormProps {
  basicInfo: ProductBasicInfo;
  setBasicInfo: React.Dispatch<React.SetStateAction<ProductBasicInfo>>;
}

const categories = [
  { value: 'clothing', label: 'Clothing' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'home', label: 'Home & Kitchen' },
  { value: 'beauty', label: 'Beauty & Personal Care' }
];

const BasicInfoForm: React.FC<BasicInfoFormProps> = ({ basicInfo, setBasicInfo }) => {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBasicInfo(prev => ({
        ...prev,
        thumbnailImage: file,
        thumbnailUrl: URL.createObjectURL(file)
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Product Name *</Label>
        <Input
          id="name"
          value={basicInfo.name}
          onChange={e => setBasicInfo(prev => ({ ...prev, name: e.target.value }))}
          placeholder="Enter product name"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Product Description *</Label>
        <Textarea
          id="description"
          value={basicInfo.description}
          onChange={e => setBasicInfo(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Enter product description"
          required
          className="min-h-[120px]"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Product Category *</Label>
        <Select
          value={basicInfo.category}
          onValueChange={(value: ProductCategory) => 
            setBasicInfo(prev => ({ ...prev, category: value }))
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="basePrice">Base Price (₹) *</Label>
        <Input
          id="basePrice"
          type="number"
          value={basicInfo.basePrice || ''}
          onChange={e => setBasicInfo(prev => ({ 
            ...prev, 
            basePrice: parseFloat(e.target.value) || 0
          }))}
          placeholder="0.00"
          min="0"
          step="0.01"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="thumbnail">Product Thumbnail *</Label>
        <Input
          id="thumbnail"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />
        {basicInfo.thumbnailUrl && (
          <div className="mt-2">
            <img 
              src={basicInfo.thumbnailUrl} 
              alt="Product thumbnail preview" 
              className="h-32 w-32 object-cover border rounded-md"
            />
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="featured"
          checked={basicInfo.featured}
          onCheckedChange={(checked) => 
            setBasicInfo(prev => ({ ...prev, featured: !!checked }))
          }
        />
        <Label htmlFor="featured">Featured Product</Label>
      </div>
    </div>
  );
};

export default BasicInfoForm;
