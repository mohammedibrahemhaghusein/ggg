import type { Language } from '@/types';

// Translation dictionary
export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      products: 'Products',
      about: 'About Us',
      contact: 'Contact Us',
      admin: 'Admin Panel'
    },
    // Hero
    hero: {
      title: 'Premium Spices & Herbs',
      subtitle: 'Discover the finest selection of authentic spices, herbs, and natural products sourced from around the world',
      cta: 'Explore Our Products'
    },
    // Products
    products: {
      title: 'Our Products',
      subtitle: 'Browse our extensive collection of premium quality products',
      all: 'All Products',
      viewDetails: 'View Details',
      close: 'Close',
      noProducts: 'No products found in this category',
      categories: {
        spices: 'Spices',
        nuts: 'Nuts',
        'ground-spices': 'Ground Spices',
        herbal: 'Herbal Products',
        perfume: 'Perfume Products',
        other: 'Other Products'
      }
    },
    // About
    about: {
      title: 'About Us',
      subtitle: 'Your trusted source for premium spices and herbs',
      story: {
        title: 'Our Story',
        content: 'Founded with a passion for authentic flavors and natural products, we have been serving our customers with the finest selection of spices, herbs, and specialty items for over two decades. Our commitment to quality and customer satisfaction has made us a trusted name in the industry.'
      },
      mission: {
        title: 'Our Mission',
        content: 'To provide our customers with the highest quality natural products while maintaining sustainable sourcing practices and supporting local communities. We believe in the power of nature to enhance health, flavor, and well-being.'
      },
      values: {
        title: 'Our Values',
        quality: 'Premium Quality',
        authenticity: 'Authentic Sourcing',
        service: 'Exceptional Service',
        sustainability: 'Sustainability'
      }
    },
    // Contact
    contact: {
      title: 'Contact Us',
      subtitle: 'Get in touch with us for any inquiries or orders',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      form: {
        name: 'Your Name',
        email: 'Your Email',
        message: 'Your Message',
        send: 'Send Message',
        success: 'Message sent successfully!'
      }
    },
    // Footer
    footer: {
      rights: 'All rights reserved',
      description: 'Premium spices, herbs, and natural products'
    },
    // Admin
    admin: {
      title: 'Admin Panel',
      login: {
        title: 'Admin Login',
        username: 'Username',
        password: 'Password',
        submit: 'Login',
        error: 'Invalid credentials'
      },
      dashboard: {
        title: 'Dashboard',
        products: 'Products',
        appreciation: 'Appreciation Section',
        brands: 'Brands Section',
        contact: 'Contact Info',
        logout: 'Logout'
      },
      products: {
        add: 'Add Product',
        edit: 'Edit Product',
        delete: 'Delete Product',
        name: 'Product Name',
        description: 'Description',
        category: 'Category',
        images: 'Images',
        addImage: 'Add Image',
        removeImage: 'Remove',
        save: 'Save',
        cancel: 'Cancel',
        confirmDelete: 'Are you sure you want to delete this product?',
        noProducts: 'No products yet. Add your first product!'
      },
      appreciation: {
        title: 'Edit Appreciation Section',
        sectionTitle: 'Section Title',
        message: 'Message',
        images: 'Images',
        save: 'Save Changes'
      },
      brands: {
        title: 'Edit Brands Section',
        sectionTitle: 'Section Title',
        images: 'Brand Images (3 images)',
        save: 'Save Changes'
      },
      contact: {
        title: 'Edit Contact Info',
        address: 'Address',
        phone: 'Phone Number',
        email: 'Email',
        mapLat: 'Map Latitude',
        mapLng: 'Map Longitude',
        mapZoom: 'Map Zoom',
        save: 'Save Changes'
      }
    }
  },
  ar: {
    // Navigation
    nav: {
      home: 'الرئيسية',
      products: 'المنتجات',
      about: 'من نحن',
      contact: 'تواصل معنا',
      admin: 'لوحة التحكم'
    },
    // Hero
    hero: {
      title: 'توابل وأعشاب فاخرة',
      subtitle: 'اكتشف أرقى تشكيلة من التوابل الأصيلة والأعشاب والمنتجات الطبيعية من جميع أنحاء العالم',
      cta: 'استكشف منتجاتنا'
    },
    // Products
    products: {
      title: 'منتجاتنا',
      subtitle: 'تصفح تشكيلتنا الواسعة من المنتجات عالية الجودة',
      all: 'جميع المنتجات',
      viewDetails: 'عرض التفاصيل',
      close: 'إغلاق',
      noProducts: 'لا توجد منتجات في هذا التصنيف',
      categories: {
        spices: 'توابل',
        nuts: 'مكسرات',
        'ground-spices': 'توابل ناعمة',
        herbal: 'منتجات عشبية',
        perfume: 'منتجات عطارة',
        other: 'منتجات أخرى'
      }
    },
    // About
    about: {
      title: 'من نحن',
      subtitle: 'مصدرك الموثوق للتوابل والأعشاب الفاخرة',
      story: {
        title: 'قصتنا',
        content: 'تأسست شركتنا بشغف للنكهات الأصيلة والمنتجات الطبيعية، وقد قدمنا لعملائنا أرقى تشكيلة من التوابل والأعشاب والمنتجات الخاصة لأكثر من عقدين. التزامنا بالجودة ورضا العملاء جعلنا اسماً موثوقاً في الصناعة.'
      },
      mission: {
        title: 'مهمتنا',
        content: 'تزويد عملائنا بأجود المنتجات الطبيعية مع الحفاظ على مماركات sourcing المستدامة ودعم المجتمعات المحلية. نؤمن بقوة الطبيعة في تعزيز الصحة والنكهة والرفاهية.'
      },
      values: {
        title: 'قيمنا',
        quality: 'جودة ممتازة',
        authenticity: 'مصادر أصيلة',
        service: 'خدمة استثنائية',
        sustainability: 'الاستدامة'
      }
    },
    // Contact
    contact: {
      title: 'تواصل معنا',
      subtitle: 'تواصل معنا لأي استفسارات أو طلبات',
      address: 'العنوان',
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      form: {
        name: 'اسمك',
        email: 'بريدك الإلكتروني',
        message: 'رسالتك',
        send: 'إرسال الرسالة',
        success: 'تم إرسال الرسالة بنجاح!'
      }
    },
    // Footer
    footer: {
      rights: 'جميع الحقوق محفوظة',
      description: 'توابل وأعشاب ومنتجات طبيعية فاخرة'
    },
    // Admin
    admin: {
      title: 'لوحة التحكم',
      login: {
        title: 'تسجيل الدخول',
        username: 'اسم المستخدم',
        password: 'كلمة المرور',
        submit: 'دخول',
        error: 'بيانات غير صحيحة'
      },
      dashboard: {
        title: 'لوحة التحكم',
        products: 'المنتجات',
        appreciation: 'قسم الشكر والتقدير',
        brands: 'قسم الماركات',
        contact: 'معلومات التواصل',
        logout: 'تسجيل الخروج'
      },
      products: {
        add: 'إضافة منتج',
        edit: 'تعديل منتج',
        delete: 'حذف منتج',
        name: 'اسم المنتج',
        description: 'الوصف',
        category: 'التصنيف',
        images: 'الصور',
        addImage: 'إضافة صورة',
        removeImage: 'حذف',
        save: 'حفظ',
        cancel: 'إلغاء',
        confirmDelete: 'هل أنت متأكد من حذف هذا المنتج؟',
        noProducts: 'لا توجد منتجات بعد. أضف منتجك الأول!'
      },
      appreciation: {
        title: 'تعديل قسم الشكر والتقدير',
        sectionTitle: 'عنوان القسم',
        message: 'الرسالة',
        images: 'الصور',
        save: 'حفظ التغييرات'
      },
      brands: {
        title: 'تعديل قسم الماركات',
        sectionTitle: 'عنوان القسم',
        images: 'صور الماركات (3 صور)',
        save: 'حفظ التغييرات'
      },
      contact: {
        title: 'تعديل معلومات التواصل',
        address: 'العنوان',
        phone: 'رقم الهاتف',
        email: 'البريد الإلكتروني',
        mapLat: 'خط العرض',
        mapLng: 'خط الطول',
        mapZoom: 'تكبير الخريطة',
        save: 'حفظ التغييرات'
      }
    }
  }
};

// Get translation
export const t = (key: string, lang: Language): string => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      return key; // Return key if translation not found
    }
  }
  
  return typeof value === 'string' ? value : key;
};

// Get category name
export const getCategoryName = (categoryId: string, lang: Language): string => {
  const key = `products.categories.${categoryId}`;
  return t(key, lang);
};
