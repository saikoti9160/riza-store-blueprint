
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Printer, ArrowLeft } from "lucide-react";

const PrintProductDetails = () => {
  const { productId } = useParams<{ productId: string }>();
  const { product, loading, error } = useProduct(productId || "");
  const [shippingAddress, setShippingAddress] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const navigate = useNavigate();
  
  // Print function
  const handlePrint = () => {
    window.print();
  };
  
  if (loading) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="h-64 bg-gray-200 rounded mb-6"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          </div>
        </div>
      </div>
    );
  }
  
  if (error || !product) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-4">Product not found</h1>
          <p className="text-gray-600 mb-6">{error || "This product does not exist or has been removed."}</p>
          <Button onClick={() => navigate('/admin/products')}>Back to Products</Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen">
      {/* Non-printable controls */}
      <div className="p-6 print:hidden">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 flex justify-between items-center">
            <Button 
              variant="outline" 
              onClick={() => navigate('/admin/products')}
              className="flex items-center"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
            
            <Button 
              onClick={handlePrint}
              className="bg-riza-green hover:bg-riza-green/90 text-white flex items-center"
            >
              <Printer className="mr-2 h-4 w-4" />
              Print Details
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-1">Customer Name</label>
              <Input 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter customer name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Customer Phone</label>
              <Input 
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Enter customer phone"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Shipping Address</label>
              <Input 
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="Enter shipping address"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Printable content */}
      <div className="p-6 max-w-4xl mx-auto border rounded-lg">
        <div className="border-b pb-4 mb-4">
          <h1 className="text-2xl font-bold mb-2">Product Shipping Details</h1>
          <p className="text-sm text-gray-500">Generated on {new Date().toLocaleDateString()}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-center">
            <img 
              src={product.imageUrl || "https://placehold.co/300x300?text=No+Image"}
              alt={product.name}
              className="max-h-40 object-contain"
            />
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <div>
              <h2 className="text-xl font-semibold">{product.name}</h2>
              <p className="text-gray-700 text-sm">{product.description}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="font-medium block">Product ID:</span>
                <span>{product.id}</span>
              </div>
              <div>
                <span className="font-medium block">Price:</span>
                <span>₹{product.price?.toFixed(2)}</span>
              </div>
              {product.color && (
                <div>
                  <span className="font-medium block">Color:</span>
                  <span>{product.color}</span>
                </div>
              )}
              {product.size && (
                <div>
                  <span className="font-medium block">Size:</span>
                  <span>{product.size}</span>
                </div>
              )}
              {product.stockQuantity !== undefined && (
                <div>
                  <span className="font-medium block">Stock:</span>
                  <span>{product.stockQuantity}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="border-t pt-4">
          <h3 className="font-semibold mb-2">Shipping Information</h3>
          {customerName && (
            <p className="mb-1"><span className="font-medium">Customer:</span> {customerName}</p>
          )}
          {customerPhone && (
            <p className="mb-1"><span className="font-medium">Phone:</span> {customerPhone}</p>
          )}
          {shippingAddress && (
            <div>
              <span className="font-medium">Address:</span>
              <p className="whitespace-pre-line">{shippingAddress}</p>
            </div>
          )}
          {!customerName && !customerPhone && !shippingAddress && (
            <p className="text-gray-500 italic">No shipping information provided</p>
          )}
        </div>
      </div>
      
      {/* Print styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { font-size: 12pt; }
          .print\\:hidden { display: none !important; }
        }
      `}} />
    </div>
  );
};

export default PrintProductDetails;
