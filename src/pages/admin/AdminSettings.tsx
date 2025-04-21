
import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AdminSettings = () => {
  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Settings</h2>
        <p className="text-muted-foreground">Configure your admin dashboard settings</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dashboard Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Settings interface coming soon.</p>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminSettings;
