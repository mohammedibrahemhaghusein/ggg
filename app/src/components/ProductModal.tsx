import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import type { Product } from '@/types';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'ar';
  t: (key: string) => string;
}

export const ProductModal = ({ product, isOpen, onClose, language, t }: ProductModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) return null;

  const images = product.images.length > 0 ? product.images : ['/images/placeholder.jpg'];
  const hasMultipleImages = images.length > 1;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl w-[95%] p-0 overflow-hidden bg-white rounded-xl">
        <VisuallyHidden>
          <DialogTitle>{product.name[language]}</DialogTitle>
        </VisuallyHidden>
        
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-white/80 hover:bg-white rounded-full shadow-md"
        >
          <X className="w-5 h-5" />
        </Button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Gallery */}
          <div className="relative bg-gray-100 aspect-square md:aspect-auto md:min-h-[400px]">
            <img
              src={images[currentImageIndex]}
              alt={product.name[language]}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
              }}
            />
            
            {/* Image Navigation */}
            {hasMultipleImages && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full shadow-md"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full shadow-md"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
                
                {/* Image Indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentImageIndex ? 'bg-amber-600' : 'bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Product Info */}
          <div className="p-6 flex flex-col">
            <div className="flex-1">
              <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full mb-3">
                {t(`products.categories.${product.category}`)}
              </span>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {product.name[language]}
              </h2>
              
              <p className="text-gray-600 leading-relaxed">
                {product.description[language]}
              </p>
            </div>

            {/* Thumbnail Gallery */}
            {hasMultipleImages && (
              <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      index === currentImageIndex ? 'border-amber-600' : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name[language]} - ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Close Button at Bottom */}
            <Button
              onClick={onClose}
              variant="outline"
              className="mt-6 w-full border-amber-600 text-amber-700 hover:bg-amber-50"
            >
              {t('products.close')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
