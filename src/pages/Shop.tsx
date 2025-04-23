import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { useProducts } from '@/hooks/useProducts';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

const Shop = () => {
  const { products, loading, error } = useProducts();
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [colorFilters, setColorFilters] = useState<string[]>([]);
  const [sizeFilters, setSizeFilters] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<string>('default');

  const colors = [...new Set(products.map(product => product.color).filter(Boolean))];
  const sizes = [...new Set(products.map(product => product.size).filter(Boolean))];

  const toggleColorFilter = (color: string) => {
    setColorFilters(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  const toggleSizeFilter = (size: string) => {
    setSizeFilters(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const clearFilters = () => {
    setPriceFilter('all');
    setColorFilters([]);
    setSizeFilters([]);
    setSortOrder('default');
  };

  const filteredProducts = products
    .filter(product => {
      if (priceFilter === 'under400' && product.price >= 400) return false;
      if (priceFilter === '400to700' && (product.price < 400 || product.price > 700)) return false;
      if (priceFilter === 'over700' && product.price <= 700) return false;

      if (colorFilters.length > 0 && (!product.color || !colorFilters.includes(product.color))) return false;
      if (sizeFilters.length > 0 && (!product.size || !sizeFilters.includes(product.size))) return false;

      return true;
    })
    .sort((a, b) => {
      if (sortOrder === 'priceLowToHigh') return a.price - b.price;
      if (sortOrder === 'priceHighToLow') return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container mx-auto px-4 pt-20 py-8">
        <h1 className="font-playfair text-3xl md:text-4xl text-riza-brown mb-8">Shop Our Collection</h1>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/4">
            <div className="bg-riza-beige p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-playfair text-xl text-riza-brown">Filters</h2>
                {(colorFilters.length > 0 || sizeFilters.length > 0 || priceFilter !== 'all') && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-sm text-riza-brown hover:bg-riza-brown/10"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Clear All
                  </Button>
                )}
              </div>

              <div className="mb-6">
                <h3 className="font-medium mb-2">Price Range (INR)</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="priceAll"
                      name="priceRange"
                      checked={priceFilter === 'all'}
                      onChange={() => setPriceFilter('all')}
                      className="mr-2"
                    />
                    <Label htmlFor="priceAll">All Prices</Label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="priceUnder400"
                      name="priceRange"
                      checked={priceFilter === 'under400'}
                      onChange={() => setPriceFilter('under400')}
                      className="mr-2"
                    />
                    <Label htmlFor="priceUnder400">Under ₹400</Label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="price400to700"
                      name="priceRange"
                      checked={priceFilter === '400to700'}
                      onChange={() => setPriceFilter('400to700')}
                      className="mr-2"
                    />
                    <Label htmlFor="price400to700">₹400 - ₹700</Label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="priceOver700"
                      name="priceRange"
                      checked={priceFilter === 'over700'}
                      onChange={() => setPriceFilter('over700')}
                      className="mr-2"
                    />
                    <Label htmlFor="priceOver700">Over ₹700</Label>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium mb-2">Size</h3>
                <div className="space-y-2">
                  {sizes.map((size, index) => (
                    <div key={index} className="flex items-center">
                      <Checkbox
                        id={`size-${size}`}
                        checked={sizeFilters.includes(size)}
                        onCheckedChange={() => toggleSizeFilter(size)}
                        className="mr-2"
                      />
                      <Label htmlFor={`size-${size}`}>{size}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium mb-2">Color</h3>
                <div className="space-y-2">
                  {colors.map((color, index) => (
                    <div key={index} className="flex items-center">
                      <Checkbox
                        id={`color-${color}`}
                        checked={colorFilters.includes(color)}
                        onCheckedChange={() => toggleColorFilter(color)}
                        className="mr-2"
                      />
                      <Label htmlFor={`color-${color}`}>{color}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-gray-600">
                Showing {filteredProducts.length} products
              </p>

              <div className="flex items-center">
                <label htmlFor="sort" className="text-sm mr-2">Sort by:</label>
                <select
                  id="sort"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                >
                  <option value="default">Default</option>
                  <option value="priceLowToHigh">Price: Low to High</option>
                  <option value="priceHighToLow">Price: High to Low</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-12">Loading products...</div>
            ) : error ? (
              <div className="text-center py-12 text-red-500">{error}</div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                No products match your filters. Try adjusting your selection.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link to={`/product/${product.id}`} key={product.id}>
                    <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow transform hover:-translate-y-1 duration-200">
                      <div className="aspect-w-1 aspect-h-1 w-full">
                        <img
                          src={product.imageUrl || 'https://placehold.co/400x400?text=Product+Image'}
                          alt={product.name}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-medium text-lg mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                          {product.description}
                        </p>
                        {product.size && (
                          <p className="text-xs text-gray-500">Size: {product.size}</p>
                        )}
                        {product.color && (
                          <p className="text-xs text-gray-500">Color: {product.color}</p>
                        )}
                      </CardContent>
                      <CardFooter className="p-4 pt-0 flex justify-between items-center">
                        <span className="font-medium">₹{product.price.toFixed(2)}</span>
                        <Button variant="ghost" className="text-riza-brown">
                          View Details
                        </Button>
                      </CardFooter>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
