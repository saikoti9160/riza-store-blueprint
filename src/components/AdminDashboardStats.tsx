
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ShoppingCart, 
  CreditCard, 
  Package, 
  Truck, 
  TrendingUp
} from 'lucide-react';
import { ChartContainer } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

const StatCard = ({ title, value, description, icon, trend, trendValue }: StatCardProps) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <div className="h-4 w-4 text-muted-foreground">{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
      {trend && (
        <div className={`flex items-center text-xs mt-2 ${
          trend === 'up' ? 'text-green-600' : 
          trend === 'down' ? 'text-red-600' : 'text-gray-500'
        }`}>
          <TrendingUp className="h-3 w-3 mr-1" />
          <span>{trendValue}</span>
        </div>
      )}
    </CardContent>
  </Card>
);

interface OrdersChartData {
  name: string;
  total: number;
}

const AdminDashboardStats = ({ orders }) => {
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const deliveredOrders = orders.filter(order => order.status === 'delivered').length;

  // Chart data for last 7 days
  const chartData: OrdersChartData[] = [
    { name: 'Mon', total: 420 },
    { name: 'Tue', total: 380 },
    { name: 'Wed', total: 510 },
    { name: 'Thu', total: 580 },
    { name: 'Fri', total: 650 },
    { name: 'Sat', total: 870 },
    { name: 'Sun', total: 790 },
  ];
  
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={`₹${totalRevenue.toFixed(2)}`}
          description="Total revenue from all orders"
          icon={<CreditCard className="h-4 w-4" />}
          trend="up"
          trendValue="+12.5% from last month"
        />
        <StatCard
          title="Total Orders"
          value={totalOrders}
          description="Total orders placed"
          icon={<ShoppingCart className="h-4 w-4" />}
          trend="up"
          trendValue="+8.2% from last month"
        />
        <StatCard
          title="Pending Orders"
          value={pendingOrders}
          description="Orders awaiting processing"
          icon={<Package className="h-4 w-4" />}
        />
        <StatCard
          title="Delivered Orders"
          value={deliveredOrders}
          description="Successfully delivered orders"
          icon={<Truck className="h-4 w-4" />}
          trend="up"
          trendValue="+14.6% from last month"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Sales</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
          <ChartContainer className="h-[300px]" config={{}}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
              <Bar dataKey="total" fill="#9b87f5" radius={[4, 4, 0, 0]} />
              <RechartsTooltip
                cursor={{ fill: 'rgba(0, 0, 0, 0.1)' }}
                contentStyle={{ background: '#fff', border: '1px solid #ccc', borderRadius: '4px', padding: '8px' }}
                labelFormatter={(label) => `Day: ${label}`}
                formatter={(value: number) => [`₹${value}`, 'Revenue']}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboardStats;
