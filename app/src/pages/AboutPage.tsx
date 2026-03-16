import { Target, Eye, Heart, Shield, Users, Globe } from 'lucide-react';
import type { Language } from '@/types';

interface AboutPageProps {
  language: Language;
  t: (key: string) => string;
}

export const AboutPage = ({ language, t }: AboutPageProps) => {
  const values = [
    {
      icon: Shield,
      title: t('about.values.quality'),
      description: language === 'ar' 
        ? 'نختار فقط أفضل المنتجات ونضمن جودتها'
        : 'We only select the best products and guarantee their quality'
    },
    {
      icon: Globe,
      title: t('about.values.authenticity'),
      description: language === 'ar'
        ? 'نحصل على منتجاتنا من مصادر أصيلة وموثوقة'
        : 'We source our products from authentic and trusted sources'
    },
    {
      icon: Users,
      title: t('about.values.service'),
      description: language === 'ar'
        ? 'نقدم خدمة عملاء استثنائية لجميع عملائنا'
        : 'We provide exceptional customer service to all our clients'
    },
    {
      icon: Heart,
      title: t('about.values.sustainability'),
      description: language === 'ar'
        ? 'نؤمن بالاستدامة وندعم المجتمعات المحلية'
        : 'We believe in sustainability and support local communities'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-900 to-amber-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('about.title')}</h1>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">{t('about.subtitle')}</p>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Our Story */}
            <div className="bg-amber-50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{t('about.story.title')}</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {t('about.story.content')}
              </p>
            </div>

            {/* Our Mission */}
            <div className="bg-orange-50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{t('about.mission.title')}</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {t('about.mission.content')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('about.values.title')}</h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-amber-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-amber-300 mb-2">20+</div>
              <div className="text-amber-100">
                {language === 'ar' ? 'سنوات من الخبرة' : 'Years of Experience'}
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-amber-300 mb-2">500+</div>
              <div className="text-amber-100">
                {language === 'ar' ? 'منتج متنوع' : 'Products Variety'}
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-amber-300 mb-2">50+</div>
              <div className="text-amber-100">
                {language === 'ar' ? 'شركاء حول العالم' : 'Global Partners'}
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-amber-300 mb-2">100%</div>
              <div className="text-amber-100">
                {language === 'ar' ? 'رضا العملاء' : 'Customer Satisfaction'}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
