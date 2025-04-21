
import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AdminPayments = () => {
  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Payments</h2>
        <p className="text-muted-foreground">Track and manage all payment transactions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Payment management interface coming soon.</p>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminPayments;
