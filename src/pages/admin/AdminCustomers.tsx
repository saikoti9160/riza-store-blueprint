
import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AdminCustomers = () => {
  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Customers</h2>
        <p className="text-muted-foreground">Manage customer information and accounts</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Customer Accounts</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Customer management interface coming soon.</p>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminCustomers;
