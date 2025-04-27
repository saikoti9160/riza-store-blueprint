
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminLayout from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Printer, ArrowUpDown, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";
import { sortData } from '@/lib/sorting';

const ITEMS_PER_PAGE = 10;

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' as 'desc' | 'asc' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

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
                <p><strong>Status:</strong> 
                  <span class="status ${selectedOrder.status}">
                    ${selectedOrder.status}
                  </span>
                </p>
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
            
            <h3>Order Items</h3>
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
              </tbody>
            </table>
            
            <div class="total">
              <p>Subtotal: ₹${selectedOrder.total.toFixed(2)}</p>
              <h2>Total: ₹${selectedOrder.total.toFixed(2)}</h2>
            </div>
            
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

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
  };

  const closeOrderDetails = () => {
    setSelectedOrder(null);
  };

  const SortableHeader = ({ label, sortKey }) => (
    <div 
      className="flex items-center cursor-pointer" 
      onClick={() => handleSort(sortKey)}
    >
      {label}
      <ArrowUpDown className="ml-2 h-4 w-4" />
    </div>
  );

  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Orders Management</h2>
        <p className="text-muted-foreground">Manage and track all customer orders</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Orders</CardTitle>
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
            {selectedOrder && (
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOrder(null)}
                >
                  Back to List
                </Button>
                <Button
                  onClick={printOrderDetails}
                  size="sm"
                  className="bg-riza-green hover:bg-riza-green/90 text-white flex items-center"
                >
                  <Printer className="mr-2 h-4 w-4" />
                  Print Order
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {selectedOrder ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-accent/30 p-4 rounded-lg">
                  <h3 className="font-medium mb-2">Order Information</h3>
                  <p className="text-sm mb-1"><span className="font-medium">Order ID:</span> {selectedOrder.id}</p>
                  <p className="text-sm mb-1">
                    <span className="font-medium">Date:</span> {new Date(selectedOrder.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-sm mb-1"><span className="font-medium">Total:</span> ₹{selectedOrder.total.toFixed(2)}</p>
                  <p className="text-sm mb-1">
                    <span className="font-medium">Status:</span> 
                    <span className={`ml-1 px-2 py-1 rounded text-xs ${
                      selectedOrder.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      selectedOrder.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      selectedOrder.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedOrder.status}
                    </span>
                  </p>
                </div>
                
                <div className="bg-accent/30 p-4 rounded-lg">
                  <h3 className="font-medium mb-2">Customer Information</h3>
                  <p className="text-sm mb-1"><span className="font-medium">ID:</span> {selectedOrder.userId}</p>
                  {selectedOrder.shippingDetails && (
                    <>
                      <p className="text-sm mb-1"><span className="font-medium">Name:</span> {selectedOrder.shippingDetails.name || 'N/A'}</p>
                      <p className="text-sm mb-1"><span className="font-medium">Email:</span> {selectedOrder.shippingDetails.email || 'N/A'}</p>
                      <p className="text-sm mb-1"><span className="font-medium">Phone:</span> {selectedOrder.shippingDetails.phone || 'N/A'}</p>
                    </>
                  )}
                  <p className="text-sm mb-1"><span className="font-medium">Payment:</span> {selectedOrder.paymentMethod}</p>
                </div>
                
                <div className="bg-accent/30 p-4 rounded-lg">
                  <h3 className="font-medium mb-2">Shipping Address</h3>
                  {selectedOrder.shippingDetails ? (
                    <div className="text-sm">
                      <p className="mb-1">{selectedOrder.shippingDetails.address || 'N/A'}</p>
                      <p className="mb-1">{selectedOrder.shippingDetails.city || 'N/A'}, {selectedOrder.shippingDetails.state || 'N/A'}</p>
                      <p className="mb-1">{selectedOrder.shippingDetails.zip || 'N/A'}</p>
                    </div>
                  ) : selectedOrder.address ? (
                    <div className="text-sm">
                      <p className="mb-1">{selectedOrder.address.street || 'N/A'}</p>
                      <p className="mb-1">{selectedOrder.address.city || 'N/A'}, {selectedOrder.address.state || 'N/A'}</p>
                      <p className="mb-1">{selectedOrder.address.zip || 'N/A'}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No address provided</p>
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-3">Order Items</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.products.map((product, index) => (
                      <TableRow key={index}>
                        <TableCell>{product.name}</TableCell>
                        <TableCell>{product.quantity}</TableCell>
                        <TableCell>₹{product.price.toFixed(2)}</TableCell>
                        <TableCell className="text-right">₹{(product.price * product.quantity).toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell colSpan={3} className="text-right font-medium">Total</TableCell>
                      <TableCell className="text-right font-bold">₹{selectedOrder.total.toFixed(2)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              
              <div>
                <h3 className="font-medium mb-3">Update Status</h3>
                <Select
                  defaultValue={selectedOrder.status}
                  onValueChange={(value) => handleStatusUpdate(selectedOrder.id, value)}
                >
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead onClick={() => handleSort('id')}>
                        <SortableHeader label="Order ID" sortKey="id" />
                      </TableHead>
                      <TableHead>
                        <SortableHeader label="Date" sortKey="createdAt" />
                      </TableHead>
                      <TableHead>
                        <SortableHeader label="Customer" sortKey="userId" />
                      </TableHead>
                      <TableHead>
                        <SortableHeader label="Total" sortKey="total" />
                      </TableHead>
                      <TableHead>
                        <SortableHeader label="Status" sortKey="status" />
                      </TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Shipping Address</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedOrders.map((order) => (
                      <TableRow 
                        key={order.id} 
                        className="hover:bg-accent/50 cursor-pointer"
                        onClick={() => viewOrderDetails(order)}
                      >
                        <TableCell>{order.id.substring(0, 8)}</TableCell>
                        <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          {order.shippingDetails?.name || order.userId}
                        </TableCell>
                        <TableCell>₹{order.total.toFixed(2)}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs ${
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                            order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                            order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {order.status}
                          </span>
                        </TableCell>
                        <TableCell>{order.paymentMethod}</TableCell>
                        <TableCell>
                          {order.shippingDetails ? (
                            <div className="text-sm">
                              <p>{order.shippingDetails.address || 'N/A'}</p>
                              <p>{order.shippingDetails.city || 'N/A'}, {order.shippingDetails.state || 'N/A'}</p>
                              <p>{order.shippingDetails.zip || 'N/A'}</p>
                            </div>
                          ) : order.address ? (
                            <div className="text-sm">
                              <p>{order.address.street || 'N/A'}</p>
                              <p>{order.address.city || 'N/A'}, {order.address.state || 'N/A'}</p>
                              <p>{order.address.zip || 'N/A'}</p>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">No address</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div onClick={(e) => e.stopPropagation()}>
                            <Select
                              defaultValue={order.status}
                              onValueChange={(value) => handleStatusUpdate(order.id, value)}
                            >
                              <SelectTrigger className="w-[130px]">
                                <SelectValue placeholder="Status" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="processing">Processing</SelectItem>
                                <SelectItem value="shipped">Shipped</SelectItem>
                                <SelectItem value="delivered">Delivered</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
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
