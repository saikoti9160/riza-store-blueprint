
import { useState } from 'react';

export interface AnalyticsData {
  name: string;
  revenue: number;
  orders: number;
}

export const useAnalytics = () => {
  // Static data for analytics that doesn't require Firestore permissions
  const [data] = useState<AnalyticsData[]>([
    { name: 'Jan', revenue: 4200, orders: 42 },
    { name: 'Feb', revenue: 3800, orders: 38 },
    { name: 'Mar', revenue: 5100, orders: 51 },
    { name: 'Apr', revenue: 5800, orders: 58 },
    { name: 'May', revenue: 6500, orders: 65 },
    { name: 'Jun', revenue: 8700, orders: 87 },
    { name: 'Jul', revenue: 7900, orders: 79 },
  ]);

  // Calculate analytics metrics
  const totalRevenue = data.reduce((sum, month) => sum + month.revenue, 0);
  const totalOrders = data.reduce((sum, month) => sum + month.orders, 0);
  const averageOrderValue = totalRevenue / totalOrders;
  
  return {
    data,
    metrics: {
      totalRevenue,
      totalOrders,
      averageOrderValue
    }
  };
};
