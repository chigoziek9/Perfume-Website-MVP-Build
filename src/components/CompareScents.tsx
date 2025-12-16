import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { products } from '../data/products';

export function CompareScents() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const maxCompare = 3;

  const toggleProduct = (productId: string) => {
    if (selectedProducts.includes(productId)) {
      setSelectedProducts(selectedProducts.filter(id => id !== productId));
    } else if (selectedProducts.length < maxCompare) {
      setSelectedProducts([...selectedProducts, productId]);
    }
  };

  const selectedProductDetails = selectedProducts.map(id => 
    products.find(p => p.id === id)!
  );

  return (
    <div className="min-h-screen py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl text-[#8B7355] mb-4">Compare Scents</h1>
          <p className="text-[#6B5D52]">
            Select up to {maxCompare} fragrances to compare side by side
          </p>
        </div>

        {/* Selected Products Bar */}
        <div className="mb-8 bg-white p-6">
          <div className="flex items-center gap-4">
            <span className="text-[#6B5D52]">Comparing:</span>
            <div className="flex gap-2 flex-wrap flex-1">
              {selectedProducts.length === 0 ? (
                <span className="text-[#A89080]">No fragrances selected</span>
              ) : (
                selectedProducts.map(id => {
                  const product = products.find(p => p.id === id);
                  return (
                    <button
                      key={id}
                      onClick={() => toggleProduct(id)}
                      className="flex items-center gap-2 bg-[#F5F0EB] text-[#6B5D52] px-4 py-2 hover:bg-[#E8DFD8] transition-colors"
                    >
                      {product?.name}
                      <X className="w-4 h-4" />
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Product Selection */}
        <div className="mb-12">
          <h3 className="text-xl text-[#8B7355] mb-6">Select Fragrances</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {products.map(product => {
              const isSelected = selectedProducts.includes(product.id);
              const isDisabled = !isSelected && selectedProducts.length >= maxCompare;

              return (
                <button
                  key={product.id}
                  onClick={() => toggleProduct(product.id)}
                  disabled={isDisabled}
                  className={`text-left transition-all ${
                    isDisabled ? 'opacity-40 cursor-not-allowed' : ''
                  }`}
                >
                  <div className={`aspect-square bg-white p-2 border-2 transition-colors ${
                    isSelected ? 'border-[#8B7355]' : 'border-transparent hover:border-[#E8DFD8]'
                  }`}>
                    <div className="w-full h-32 bg-[#F5F0EB] mb-2">
                      <img
                        src="https://images.unsplash.com/photo-1760113559708-84e7a148ec68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjUzODIyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-sm text-[#8B7355]">{product.name}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Table */}
        {selectedProductDetails.length > 0 && (
          <div className="bg-white overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-[#E8DFD8]">
                  <th className="text-left p-4 text-[#8B7355]">Feature</th>
                  {selectedProductDetails.map(product => (
                    <th key={product.id} className="p-4 text-center">
                      <div className="w-32 h-40 bg-[#F5F0EB] mx-auto mb-2">
                        <img
                          src="https://images.unsplash.com/photo-1760113559708-84e7a148ec68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjUzODIyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-[#8B7355]">{product.name}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#E8DFD8]">
                  <td className="p-4 text-[#6B5D52]">Price</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      ${product.price}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-[#E8DFD8] bg-[#FAF8F5]">
                  <td className="p-4 text-[#6B5D52]">Fragrance Family</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      {product.fragranceFamily}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-[#E8DFD8]">
                  <td className="p-4 text-[#6B5D52]">Top Notes</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      {product.notes.top.join(', ')}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-[#E8DFD8] bg-[#FAF8F5]">
                  <td className="p-4 text-[#6B5D52]">Middle Notes</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      {product.notes.middle.join(', ')}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-[#E8DFD8]">
                  <td className="p-4 text-[#6B5D52]">Base Notes</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      {product.notes.base.join(', ')}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-[#E8DFD8] bg-[#FAF8F5]">
                  <td className="p-4 text-[#6B5D52]">Longevity</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      {product.longevity}/5
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-[#E8DFD8]">
                  <td className="p-4 text-[#6B5D52]">Projection</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      {product.projection}/5
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-[#E8DFD8] bg-[#FAF8F5]">
                  <td className="p-4 text-[#6B5D52]">Concentration</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      {product.concentration}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-[#E8DFD8]">
                  <td className="p-4 text-[#6B5D52]">Available Sizes</td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center text-[#6B5D52]">
                      {product.sizes.join('ml, ')}ml
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4"></td>
                  {selectedProductDetails.map(product => (
                    <td key={product.id} className="p-4 text-center">
                      <a
                        href={`/product/${product.id}`}
                        className="inline-block bg-[#8B7355] text-white px-6 py-2 hover:bg-[#6B5D52] transition-colors"
                      >
                        View Details
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
