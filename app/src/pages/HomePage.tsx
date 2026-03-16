import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Award, Truck, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Language, AppreciationSection, BrandsSection } from '@/types';

interface HomePageProps {
  language: Language;
  t: (key: string) => string;
  appreciation: AppreciationSection | null;
  brands: BrandsSection | null;
}

export const HomePage = ({ language, t, appreciation, brands }: HomePageProps) => {
  const isRTL = language === 'ar';

  const features = [
    {
      icon: Leaf,
      title: language === 'ar' ? 'طبيعي 100%' : '100% Natural',
      description: language === 'ar' 
        ? 'جميع منتجاتنا طبيعية وخالية من المواد المضافة'
        : 'All our products are natural and free from additives'
    },
    {
      icon: Award,
      title: language === 'ar' ? 'جودة ممتازة' : 'Premium Quality',
      description: language === 'ar'
        ? 'نختار فقط أفضل المنتجات من مصادر موثوقة'
        : 'We only select the best products from trusted sources'
    },
    {
      icon: Truck,
      title: language === 'ar' ? 'توصيل سريع' : 'Fast Delivery',
      description: language === 'ar'
        ? 'نوصل منتجاتك الطازجة بأسرع وقت ممكن'
        : 'We deliver your fresh products as quickly as possible'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-amber-900 mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <Link to="/products">
              <Button 
                size="lg" 
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                {t('hero.cta')}
                <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-amber-200/30 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-orange-200/30 rounded-full blur-3xl" />
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-amber-50 transition-colors"
              >
                <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appreciation Section */}
      {appreciation && (
        <section className="py-16 bg-gradient-to-br from-amber-100 to-orange-100">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <Heart className="w-6 h-6 text-red-500" />
                    <span className="text-amber-600 font-medium text-sm uppercase tracking-wide">
                      {language === 'ar' ? 'شكر خاص' : 'Special Thanks'}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    {appreciation.title[language]}
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {appreciation.message[language]}
                  </p>
                </div>
                <div className="bg-amber-50 p-8 md:p-12">
                  {appreciation.images.length > 0 ? (
                    <div className={`grid gap-4 ${appreciation.images.length === 1 ? 'grid-cols-1' : appreciation.images.length === 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
                      {appreciation.images.slice(0, 4).map((image, index) => (
                        <div 
                          key={index} 
                          className={`rounded-xl overflow-hidden shadow-md ${
                            index === 0 && appreciation.images.length === 1 ? 'aspect-video' : 'aspect-square'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`Appreciation ${index + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center">
                        <Heart className="w-16 h-16 text-amber-200 mx-auto mb-4" />
                        <p className="text-amber-400 text-sm">
                          {language === 'ar' ? 'يمكنك إضافة صور من لوحة التحكم' : 'You can add images from admin panel'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Brands Section */}
      {brands && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {brands.title[language]}
              </h2>
              <div className="w-20 h-1 bg-amber-600 mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-3 gap-6 md:gap-12 max-w-4xl mx-auto">
              {brands.images.length > 0 ? (
                brands.images.slice(0, 3).map((image, index) => (
                  <div 
                    key={index}
                    className="aspect-square bg-gray-50 rounded-2xl p-6 flex items-center justify-center hover:shadow-lg transition-shadow"
                  >
                    <img
                      src={image}
                      alt={`Brand ${index + 1}`}
                      className="max-w-full max-h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                      }}
                    />
                  </div>
                ))
              ) : (
                <>
                  {[1, 2, 3].map((index) => (
                    <div 
                      key={index}
                      className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center"
                    >
                      <span className="text-gray-400 text-sm">
                        {language === 'ar' ? `الماركة ${index}` : `Brand ${index}`}
                      </span>
                    </div>
                  ))}
                </>
              )}
            </div>
            
            {brands.images.length === 0 && (
              <p className="text-center text-gray-400 text-sm mt-6">
                {language === 'ar' 
                  ? 'يمكنك إضافة صور الماركات من لوحة التحكم' 
                  : 'You can add brand images from admin panel'}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
