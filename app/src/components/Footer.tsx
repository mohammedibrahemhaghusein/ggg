import { Link } from 'react-router-dom';
import type { Language } from '@/types';

interface FooterProps {
  language: Language;
  t: (key: string) => string;
}

export const Footer = ({ language, t }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/products', label: t('nav.products') },
    { path: '/about', label: t('nav.about') },
    { path: '/contact', label: t('nav.contact') },
  ];

  return (
    <footer className="bg-amber-900 text-amber-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <span className="text-amber-800 font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold">
                {language === 'ar' ? 'توابل الشرق' : 'Spices & Herbs'}
              </span>
            </div>
            <p className="text-amber-200/80 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-amber-200/80 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/admin"
                  className="text-amber-200/80 hover:text-white transition-colors text-sm"
                >
                  {t('nav.admin')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              {language === 'ar' ? 'معلومات التواصل' : 'Contact Info'}
            </h3>
            <div className="space-y-2 text-sm text-amber-200/80">
              <p>{language === 'ar' ? 'الشارع الرئيسي، سوق التوابل' : 'Main Street, Spice Market'}</p>
              <p>+971 50 123 4567</p>
              <p>info@spicescompany.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-800 mt-8 pt-8 text-center text-sm text-amber-200/60">
          <p>
            &copy; {currentYear} {language === 'ar' ? 'توابل الشرق' : 'Spices & Herbs'}. {t('footer.rights')}.
          </p>
        </div>
      </div>
    </footer>
  );
};
