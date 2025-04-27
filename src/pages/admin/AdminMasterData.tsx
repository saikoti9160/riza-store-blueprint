
import React, { useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useMasterData } from '@/contexts/MasterDataContext';
import CategoryManager from './components/masterdata/CategoryManager';
import ColorManager from './components/masterdata/ColorManager';
import SizeManager from './components/masterdata/SizeManager';
import { Loader2 } from 'lucide-react';

const AdminMasterData = () => {
  const [activeTab, setActiveTab] = useState('categories');
  const { loading } = useMasterData();

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Master Data Management</h2>
          <p className="text-muted-foreground">Manage categories, colors, sizes and other master data</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <span className="ml-2 text-muted-foreground">Loading master data...</span>
        </div>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="colors">Colors</TabsTrigger>
            <TabsTrigger value="sizes">Sizes</TabsTrigger>
          </TabsList>
          <TabsContent value="categories">
            <CategoryManager />
          </TabsContent>
          <TabsContent value="colors">
            <ColorManager />
          </TabsContent>
          <TabsContent value="sizes">
            <SizeManager />
          </TabsContent>
        </Tabs>
      )}
    </AdminLayout>
  );
};

export default AdminMasterData;
