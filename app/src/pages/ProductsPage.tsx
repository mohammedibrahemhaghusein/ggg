import { useState, useMemo } from 'react';
import type { Product, ProductCategory, Language } from '@/types';
import { categories } from '@/store';
import { ProductModal } from '@/components/ProductModal';
import { Button } from '@/components/ui/button';

interface ProductsPageProps {
  language: Language;
  t: (key: string) => string;
  products: Product[];
}

export const ProductsPage = ({ language, t, products }: ProductsPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeProductModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('products.title')}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">{t('products.subtitle')}</p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            className={selectedCategory === 'all' 
              ? 'bg-amber-600 hover:bg-amber-700 text-white' 
              : 'border-amber-600 text-amber-700 hover:bg-amber-50'
            }
          >
            {t('products.all')}
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(cat.id)}
              className={selectedCategory === cat.id 
                ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                : 'border-amber-600 text-amber-700 hover:bg-amber-50'
              }
            >
              {cat.name[language]}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => openProductModal(product)}
                className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden"
              >
                {/* Product Image */}
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={product.images[0] || '/images/placeholder.jpg'}
                    alt={product.name[language]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                    }}
                  />
                </div>
                
                {/* Product Info */}
                <div className="p-4">
                  <span className="text-xs text-amber-600 font-medium">
                    {t(`products.categories.${product.category}`)}
                  </span>
                  <h3 className="font-semibold text-gray-900 mt-1 line-clamp-2 text-sm">
                    {product.name[language]}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">📦</span>
            </div>
            <p className="text-gray-500 text-lg">{t('products.noProducts')}</p>
          </div>
        )}
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={closeProductModal}
        language={language}
        t={t}
      />
    </div>
  );
};
