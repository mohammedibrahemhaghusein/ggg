import type { 
  Product, 
  ProductCategory, 
  AppreciationSection, 
  BrandsSection, 
  ContactInfo 
} from '@/types';

// Initial sample products
const initialProducts: Product[] = [
  {
    id: '1',
    name: {
      en: 'Premium Black Pepper',
      ar: 'فلفل أسود فاخر'
    },
    description: {
      en: 'High-quality black pepper sourced from the finest farms, perfect for all your cooking needs.',
      ar: 'فلفل أسود عالي الجودة من أفضل المزارع، مثالي لجميع احتياجات الطبخ.'
    },
    images: ['/images/products/pepper-1.jpg'],
    category: 'spices',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    name: {
      en: 'Cumin Seeds',
      ar: 'حبوب الكمون'
    },
    description: {
      en: 'Aromatic cumin seeds that add a warm, earthy flavor to your dishes.',
      ar: 'حبوب الكمون العطرية التي تضيف نكهة دافئة وترابية لأطباقك.'
    },
    images: ['/images/products/cumin-1.jpg'],
    category: 'spices',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    name: {
      en: 'Premium Almonds',
      ar: 'لوز فاخر'
    },
    description: {
      en: 'Fresh, crunchy almonds perfect for snacking or adding to your favorite recipes.',
      ar: 'لوز طازج ومقرمش مثالي للتناول كوجبة خفيفة أو إضافته إلى وصفاتك المفضلة.'
    },
    images: ['/images/products/almonds-1.jpg'],
    category: 'nuts',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '4',
    name: {
      en: 'Cashew Nuts',
      ar: 'كاجو'
    },
    description: {
      en: 'Creamy, delicious cashew nuts with a rich, buttery flavor.',
      ar: 'كاجو كريمي ولذيذ بنكهة غنية وزبدية.'
    },
    images: ['/images/products/cashew-1.jpg'],
    category: 'nuts',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '5',
    name: {
      en: 'Ground Turmeric',
      ar: 'كركم مطحون'
    },
    description: {
      en: 'Fine ground turmeric powder with vibrant color and rich flavor.',
      ar: 'مسحوق الكركم المطحون الناعم بلون زاهي ونكهة غنية.'
    },
    images: ['/images/products/turmeric-1.jpg'],
    category: 'ground-spices',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '6',
    name: {
      en: 'Ground Cinnamon',
      ar: 'قرفة مطحونة'
    },
    description: {
      en: 'Sweet, aromatic ground cinnamon perfect for baking and desserts.',
      ar: 'قرفة مطحونة حلوة وعطرية مثالية للخبز والحلويات.'
    },
    images: ['/images/products/cinnamon-1.jpg'],
    category: 'ground-spices',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '7',
    name: {
      en: 'Chamomile Flowers',
      ar: 'زهور البابونج'
    },
    description: {
      en: 'Dried chamomile flowers for a soothing and relaxing herbal tea.',
      ar: 'زهور البابونج المجففة لشاي أعشاب مهدئ ومريح.'
    },
    images: ['/images/products/chamomile-1.jpg'],
    category: 'herbal',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '8',
    name: {
      en: 'Peppermint Leaves',
      ar: 'أوراق النعناع'
    },
    description: {
      en: 'Fresh dried peppermint leaves for a refreshing herbal infusion.',
      ar: 'أوراق النعناع الطازجة المجففة لمنقوع أعشاب منعش.'
    },
    images: ['/images/products/peppermint-1.jpg'],
    category: 'herbal',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '9',
    name: {
      en: 'Oud Oil',
      ar: 'دهن العود'
    },
    description: {
      en: 'Premium quality oud oil with a rich, woody fragrance.',
      ar: 'دهن عود عالي الجودة برائحة خشبية غنية.'
    },
    images: ['/images/products/oud-1.jpg'],
    category: 'perfume',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '10',
    name: {
      en: 'Rose Water',
      ar: 'ماء الورد'
    },
    description: {
      en: 'Pure rose water for culinary and cosmetic use.',
      ar: 'ماء ورد نقي للاستخدامات الطهي والتجميلية.'
    },
    images: ['/images/products/rosewater-1.jpg'],
    category: 'perfume',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '11',
    name: {
      en: 'Saffron Threads',
      ar: 'خيوط الزعفران'
    },
    description: {
      en: 'Premium saffron threads for adding color and flavor to your dishes.',
      ar: 'خيوط الزعفران الفاخرة لإضافة اللون والنكهة لأطباقك.'
    },
    images: ['/images/products/saffron-1.jpg'],
    category: 'other',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '12',
    name: {
      en: 'Sumac',
      ar: 'سماق'
    },
    description: {
      en: 'Tangy, lemony sumac perfect for Middle Eastern cuisine.',
      ar: 'سماق حامض بليموني مثالي للمطبخ الشرق أوسطي.'
    },
    images: ['/images/products/sumac-1.jpg'],
    category: 'other',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const initialAppreciationSection: AppreciationSection = {
  title: {
    en: 'Thank You & Appreciation',
    ar: 'شكر وتقدير'
  },
  message: {
    en: 'We extend our heartfelt gratitude to all our valued customers for their continuous trust and support. Your loyalty inspires us to maintain the highest standards of quality and service.',
    ar: 'نُقدّم خالص شكرنا وتقديرنا لجميع عملائنا الكرام على ثقتهم المستمرة ودعمهم. إن ولاؤكم يُلهمنا للحفاظ على أعلى معايير الجودة والخدمة.'
  },
  images: []
};

const initialBrandsSection: BrandsSection = {
  title: {
    en: 'Our Brands',
    ar: 'الماركات الخاصة بنا'
  },
  images: []
};

const initialContactInfo: ContactInfo = {
  address: {
    en: 'Main Street, Spice Market, Building 123',
    ar: 'الشارع الرئيسي، سوق التوابل، مبنى 123'
  },
  phone: '+971 50 123 4567',
  email: 'info@spicescompany.com',
  mapLocation: {
    lat: 25.2048,
    lng: 55.2708,
    zoom: 15
  }
};

// Storage keys
const STORAGE_KEYS = {
  products: 'spices_products',
  appreciation: 'spices_appreciation',
  brands: 'spices_brands',
  contact: 'spices_contact',
  admin: 'spices_admin'
};

// Initialize storage with default data
export const initializeStore = () => {
  if (!localStorage.getItem(STORAGE_KEYS.products)) {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(initialProducts));
  }
  if (!localStorage.getItem(STORAGE_KEYS.appreciation)) {
    localStorage.setItem(STORAGE_KEYS.appreciation, JSON.stringify(initialAppreciationSection));
  }
  if (!localStorage.getItem(STORAGE_KEYS.brands)) {
    localStorage.setItem(STORAGE_KEYS.brands, JSON.stringify(initialBrandsSection));
  }
  if (!localStorage.getItem(STORAGE_KEYS.contact)) {
    localStorage.setItem(STORAGE_KEYS.contact, JSON.stringify(initialContactInfo));
  }
  if (!localStorage.getItem(STORAGE_KEYS.admin)) {
    localStorage.setItem(STORAGE_KEYS.admin, JSON.stringify({
      username: 'admin',
      password: 'admin123'
    }));
  }
};

// Products
export const getProducts = (): Product[] => {
  const data = localStorage.getItem(STORAGE_KEYS.products);
  return data ? JSON.parse(data) : [];
};

export const getProductsByCategory = (category: ProductCategory): Product[] => {
  const products = getProducts();
  return products.filter(p => p.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  const products = getProducts();
  return products.find(p => p.id === id);
};

export const addProduct = (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product => {
  const products = getProducts();
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify([...products, newProduct]));
  return newProduct;
};

export const updateProduct = (id: string, updates: Partial<Product>): Product | null => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  const updatedProduct = {
    ...products[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  products[index] = updatedProduct;
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  return updatedProduct;
};

export const deleteProduct = (id: string): boolean => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  if (filtered.length === products.length) return false;
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(filtered));
  return true;
};

// Appreciation Section
export const getAppreciationSection = (): AppreciationSection => {
  const data = localStorage.getItem(STORAGE_KEYS.appreciation);
  return data ? JSON.parse(data) : initialAppreciationSection;
};

export const updateAppreciationSection = (updates: Partial<AppreciationSection>): AppreciationSection => {
  const current = getAppreciationSection();
  const updated = { ...current, ...updates };
  localStorage.setItem(STORAGE_KEYS.appreciation, JSON.stringify(updated));
  return updated;
};

// Brands Section
export const getBrandsSection = (): BrandsSection => {
  const data = localStorage.getItem(STORAGE_KEYS.brands);
  return data ? JSON.parse(data) : initialBrandsSection;
};

export const updateBrandsSection = (updates: Partial<BrandsSection>): BrandsSection => {
  const current = getBrandsSection();
  const updated = { ...current, ...updates };
  localStorage.setItem(STORAGE_KEYS.brands, JSON.stringify(updated));
  return updated;
};

// Contact Info
export const getContactInfo = (): ContactInfo => {
  const data = localStorage.getItem(STORAGE_KEYS.contact);
  return data ? JSON.parse(data) : initialContactInfo;
};

export const updateContactInfo = (updates: Partial<ContactInfo>): ContactInfo => {
  const current = getContactInfo();
  const updated = { ...current, ...updates };
  localStorage.setItem(STORAGE_KEYS.contact, JSON.stringify(updated));
  return updated;
};

// Admin
export const verifyAdmin = (username: string, password: string): boolean => {
  const data = localStorage.getItem(STORAGE_KEYS.admin);
  if (!data) return false;
  const admin = JSON.parse(data);
  return admin.username === username && admin.password === password;
};

export const updateAdminCredentials = (username: string, password: string): void => {
  localStorage.setItem(STORAGE_KEYS.admin, JSON.stringify({ username, password }));
};

// Categories
export const categories: { id: ProductCategory; name: { en: string; ar: string } }[] = [
  { id: 'spices', name: { en: 'Spices', ar: 'توابل' } },
  { id: 'nuts', name: { en: 'Nuts', ar: 'مكسرات' } },
  { id: 'ground-spices', name: { en: 'Ground Spices', ar: 'توابل ناعمة' } },
  { id: 'herbal', name: { en: 'Herbal Products', ar: 'منتجات عشبية' } },
  { id: 'perfume', name: { en: 'Perfume Products', ar: 'منتجات عطارة' } },
  { id: 'other', name: { en: 'Other Products', ar: 'منتجات أخرى' } }
];
