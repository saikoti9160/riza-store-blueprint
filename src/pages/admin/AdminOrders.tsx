
import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, ArrowLeft } from 'lucide-react';
import { Order } from '@/types';
import { sortData, SortConfig } from '@/lib/sorting';
import { useOrders } from '@/hooks/useOrders';
import OrdersList from './components/orders/OrdersList';
import OrderDetails from './components/orders/OrderDetails';
import { Button } from '@/components/ui/button';
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";

const ITEMS_PER_PAGE = 10;

const AdminOrders = () => {
  // Use enhanced hook with selectedOrder state
  const { orders, isLoading, updateOrderStatus, selectedOrder, selectOrder } = useOrders();
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'createdAt', direction: 'desc' });

  useEffect(() => {
    let result = [...orders];
    
    if (searchQuery) {
      result = result.filter(order => 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.userId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.status.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    result = sortData(result, sortConfig);
    
    setFilteredOrders(result);
  }, [orders, searchQuery, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const ordersCollection = collection(db, "orders");
      const ordersSnapshot = await getDocs(ordersCollection);
      if (!ordersSnapshot.empty) {
        const ordersList = ordersSnapshot.docs.map(doc => {
          const data = doc.data();          
          return {
            id: doc.id,
            userId: data.userId,
            products: data.products,
            total: data.total,
            status: data.status,
            createdAt: data.createdAt,
            address: data.address,
            paymentMethod: data.paymentMethod,
            shippingDetails: data.shippingDetails
          };
        });
        setOrders(ordersList);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to fetch orders");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateDoc(doc(db, "orders", orderId), { status: newStatus });
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
      toast.success(`Order status updated to ${newStatus}`);
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error("Failed to update order status");
    }
  };

  const printOrderDetails = () => {
    if (!selectedOrder) return;
    
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const orderDate = new Date(selectedOrder.createdAt).toLocaleDateString();
      const shippingDetails = selectedOrder.shippingDetails || {};
      
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Order #${selectedOrder.id}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            h1 { color: #333; }
            .container { max-width: 800px; margin: 0 auto; }
            .header { border-bottom: 1px solid #eee; padding-bottom: 20px; margin-bottom: 20px; }
            .order-info { display: flex; justify-content: space-between; margin-bottom: 20px; }
            .order-info div { flex: 1; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th, td { border: 1px solid #eee; padding: 10px; text-align: left; }
            th { background-color: #f7f7f7; }
            .total { text-align: right; font-weight: bold; }
            .status { display: inline-block; padding: 5px 10px; border-radius: 4px; font-size: 12px; font-weight: bold; }
            .status.pending { background-color: #fff8e1; color: #f57c00; }
            .status.shipped { background-color: #e1f5fe; color: #0288d1; }
            .status.delivered { background-color: #e8f5e9; color: #388e3c; }
            .status.cancelled { background-color: #ffebee; color: #d32f2f; }
            .footer { margin-top: 40px; font-size: 12px; color: #999; text-align: center; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Riza - Order Details</h1>
              <p>Order #${selectedOrder.id}</p>
            </div>
            
            <div class="order-info">
              <div>
                <h3>Order Information</h3>
                <p><strong>Date:</strong> ${orderDate}</p>
                <p><strong>Status:</strong> ${selectedOrder.status}</p>
                <p><strong>Payment Method:</strong> ${selectedOrder.paymentMethod}</p>
              </div>
              
              <div>
                <h3>Customer Information</h3>
                <p><strong>Customer ID:</strong> ${selectedOrder.userId}</p>
                ${shippingDetails ? `
                <p><strong>Name:</strong> ${shippingDetails.name || 'N/A'}</p>
                <p><strong>Email:</strong> ${shippingDetails.email || 'N/A'}</p>
                <p><strong>Phone:</strong> ${shippingDetails.phone || 'N/A'}</p>
                ` : '<p>No customer details provided</p>'}
              </div>
            </div>
            
            <div>
              <h3>Shipping Address</h3>
              ${shippingDetails ? `
              <p>${shippingDetails.address || 'N/A'}</p>
              <p>${shippingDetails.city || 'N/A'}, ${shippingDetails.state || 'N/A'} ${shippingDetails.zip || 'N/A'}</p>
              ` : '<p>No address provided</p>'}
            </div>
            
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                ${selectedOrder.products.map(product => `
                  <tr>
                    <td>${product.name}</td>
                    <td>${product.quantity}</td>
                    <td>₹${product.price.toFixed(2)}</td>
                    <td>₹${(product.price * product.quantity).toFixed(2)}</td>
                  </tr>
                `).join('')}
                <tr>
                  <td colspan="3" style="text-align: right;"><strong>Total</strong></td>
                  <td><strong>₹${selectedOrder.total.toFixed(2)}</strong></td>
                </tr>
              </tbody>
            </table>
            
            <div class="footer">
              <p>Thank you for shopping with Riza!</p>
              <p>For any questions, please contact our customer support.</p>
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
        </html>
      `);
      
      printWindow.document.close();
    }
  };

  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="space-y-4">
          {Array(3).fill(null).map((_, i) => (
            <div key={i} className="bg-gray-100 h-16 rounded animate-pulse" />
          ))}
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Orders Management</h2>
        <p className="text-muted-foreground">Manage and track all customer orders</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>
            {selectedOrder ? (
              <div className="flex items-center">
                <Button 
                  variant="ghost" 
                  className="mr-2 p-0 hover:bg-transparent"
                  onClick={() => selectOrder(null)}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                </Button>
                Order Details
              </div>
            ) : 'All Orders'}
          </CardTitle>
          {!selectedOrder && (
            <div className="flex space-x-2 items-center">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-[250px] pl-8"
                />
              </div>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {selectedOrder ? (
            <OrderDetails 
              order={selectedOrder}
              onClose={() => selectOrder(null)}
              onStatusUpdate={updateOrderStatus}
              onPrint={printOrderDetails}
            />
          ) : (
            <>
              <OrdersList 
                orders={paginatedOrders}
                onSort={setSortConfig}
                sortConfig={sortConfig}
                onRowClick={(order) => selectOrder(order)}
                onStatusUpdate={updateOrderStatus}
              />
              
              <div className="mt-4 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                      />
                    </PaginationItem>
                    {[...Array(totalPages)].map((_, i) => (
                      <PaginationItem key={i + 1}>
                        <PaginationLink
                          onClick={() => setCurrentPage(i + 1)}
                          isActive={currentPage === i + 1}
                        >
                          {i + 1}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminOrders;
