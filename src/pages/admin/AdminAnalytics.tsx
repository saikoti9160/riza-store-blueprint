
import React from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer } from '@/components/ui/chart';
import { Line, LineChart, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';

const AdminAnalytics = () => {
  const data = [
    { name: 'Jan', revenue: 4200, orders: 42 },
    { name: 'Feb', revenue: 3800, orders: 38 },
    { name: 'Mar', revenue: 5100, orders: 51 },
    { name: 'Apr', revenue: 5800, orders: 58 },
    { name: 'May', revenue: 6500, orders: 65 },
    { name: 'Jun', revenue: 8700, orders: 87 },
    { name: 'Jul', revenue: 7900, orders: 79 },
  ];

  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Analytics</h2>
        <p className="text-muted-foreground">Sales and performance analytics</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Revenue vs Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer className="h-[300px]" config={{}}>
            <LineChart data={data}>
              <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <Line type="monotone" dataKey="revenue" stroke="#9b87f5" strokeWidth={2} />
              <Line type="monotone" dataKey="orders" stroke="#1EAEDB" strokeWidth={2} />
              <RechartsTooltip
                cursor={{ fill: 'rgba(0, 0, 0, 0.1)' }}
                contentStyle={{ background: '#fff', border: '1px solid #ccc', borderRadius: '4px', padding: '8px' }}
                labelFormatter={(label) => `Month: ${label}`}
                formatter={(value: number, name: string) => [
                  `${name === 'revenue' ? '₹' : ''}${value}`,
                  name === 'revenue' ? 'Revenue' : 'Orders'
                ]}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Popular Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Product popularity analytics coming soon.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Customer Acquisition</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Customer acquisition analytics coming soon.</p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;
