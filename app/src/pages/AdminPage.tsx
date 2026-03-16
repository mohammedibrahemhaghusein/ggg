import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Heart, 
  Tags, 
  MapPin, 
  LogOut, 
  Plus, 
  Edit2, 
  Trash2, 
  X, 
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import type { Product, ProductCategory, AppreciationSection, BrandsSection, ContactInfo, Language } from '@/types';
import { categories } from '@/store';

interface AdminPageProps {
  language: Language;
  t: (key: string) => string;
  products: Product[];
  appreciation: AppreciationSection | null;
  brands: BrandsSection | null;
  contact: ContactInfo | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => Product | null;
  deleteProduct: (id: string) => boolean;
  updateAppreciation: (updates: Partial<AppreciationSection>) => AppreciationSection;
  updateBrands: (updates: Partial<BrandsSection>) => BrandsSection;
  updateContact: (updates: Partial<ContactInfo>) => ContactInfo;
}

type AdminTab = 'products' | 'appreciation' | 'brands' | 'contact';

export const AdminPage = ({
  language,
  t,
  products,
  appreciation,
  brands,
  contact,
  isAuthenticated,
  login,
  logout,
  addProduct,
  updateProduct,
  deleteProduct,
  updateAppreciation,
  updateBrands,
  updateContact
}: AdminPageProps) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState(false);
  
  // Product form state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: { en: '', ar: '' },
    description: { en: '', ar: '' },
    category: 'spices' as ProductCategory,
    images: ['']
  });
  
  // Delete confirmation
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  
  // Appreciation form
  const [appreciationForm, setAppreciationForm] = useState({
    title: { en: '', ar: '' },
    message: { en: '', ar: '' },
    images: ['']
  });
  
  // Brands form
  const [brandsForm, setBrandsForm] = useState({
    title: { en: '', ar: '' },
    images: ['', '', '']
  });
  
  // Contact form
  const [contactForm, setContactForm] = useState({
    address: { en: '', ar: '' },
    phone: '',
    email: '',
    mapLocation: { lat: 25.2048, lng: 55.2708, zoom: 15 }
  });

  // Initialize forms when data loads
  useEffect(() => {
    if (appreciation) {
      setAppreciationForm({
        title: appreciation.title,
        message: appreciation.message,
        images: appreciation.images.length > 0 ? appreciation.images : ['']
      });
    }
  }, [appreciation]);

  useEffect(() => {
    if (brands) {
      setBrandsForm({
        title: brands.title,
        images: brands.images.length > 0 ? brands.images : ['', '', '']
      });
    }
  }, [brands]);

  useEffect(() => {
    if (contact) {
      setContactForm({
        address: contact.address,
        phone: contact.phone,
        email: contact.email,
        mapLocation: contact.mapLocation
      });
    }
  }, [contact]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(loginData.username, loginData.password);
    if (!success) {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Product handlers
  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: { en: '', ar: '' },
      description: { en: '', ar: '' },
      category: 'spices',
      images: ['']
    });
    setIsProductModalOpen(true);
  };

  const openEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      category: product.category,
      images: product.images.length > 0 ? product.images : ['']
    });
    setIsProductModalOpen(true);
  };

  const saveProduct = () => {
    const productData = {
      ...productForm,
      images: productForm.images.filter(img => img.trim() !== '')
    };
    
    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData);
    }
    setIsProductModalOpen(false);
  };

  const confirmDelete = (id: string) => {
    setDeleteConfirmId(id);
  };

  const handleDelete = () => {
    if (deleteConfirmId) {
      deleteProduct(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  const addImageField = () => {
    setProductForm({ ...productForm, images: [...productForm.images, ''] });
  };

  const removeImageField = (index: number) => {
    const newImages = productForm.images.filter((_, i) => i !== index);
    setProductForm({ ...productForm, images: newImages.length > 0 ? newImages : [''] });
  };

  const updateImageField = (index: number, value: string) => {
    const newImages = [...productForm.images];
    newImages[index] = value;
    setProductForm({ ...productForm, images: newImages });
  };

  // Appreciation handlers
  const addAppreciationImage = () => {
    setAppreciationForm({ ...appreciationForm, images: [...appreciationForm.images, ''] });
  };

  const removeAppreciationImage = (index: number) => {
    const newImages = appreciationForm.images.filter((_, i) => i !== index);
    setAppreciationForm({ ...appreciationForm, images: newImages.length > 0 ? newImages : [''] });
  };

  const updateAppreciationImage = (index: number, value: string) => {
    const newImages = [...appreciationForm.images];
    newImages[index] = value;
    setAppreciationForm({ ...appreciationForm, images: newImages });
  };

  const saveAppreciation = () => {
    updateAppreciation({
      title: appreciationForm.title,
      message: appreciationForm.message,
      images: appreciationForm.images.filter(img => img.trim() !== '')
    });
  };

  // Brands handlers
  const updateBrandImage = (index: number, value: string) => {
    const newImages = [...brandsForm.images];
    newImages[index] = value;
    setBrandsForm({ ...brandsForm, images: newImages });
  };

  const saveBrands = () => {
    updateBrands({
      title: brandsForm.title,
      images: brandsForm.images.filter(img => img.trim() !== '')
    });
  };

  // Contact handlers
  const saveContact = () => {
    updateContact(contactForm);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <LayoutDashboard className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{t('admin.login.title')}</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="username">{t('admin.login.username')}</Label>
              <Input
                id="username"
                value={loginData.username}
                onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="password">{t('admin.login.password')}</Label>
              <Input
                id="password"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
              />
            </div>
            {loginError && (
              <p className="text-red-500 text-sm">{t('admin.login.error')}</p>
            )}
            <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700">
              {t('admin.login.submit')}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-amber-50 rounded-lg text-sm text-amber-800">
            <p className="font-medium mb-1">{language === 'ar' ? 'بيانات الدخول الافتراضية:' : 'Default Login:'}</p>
            <p>{language === 'ar' ? 'اسم المستخدم: admin' : 'Username: admin'}</p>
            <p>{language === 'ar' ? 'كلمة المرور: admin123' : 'Password: admin123'}</p>
          </div>
        </div>
      </div>
    );
  }

  const sidebarItems = [
    { id: 'products' as AdminTab, label: t('admin.dashboard.products'), icon: Package },
    { id: 'appreciation' as AdminTab, label: t('admin.dashboard.appreciation'), icon: Heart },
    { id: 'brands' as AdminTab, label: t('admin.dashboard.brands'), icon: Tags },
    { id: 'contact' as AdminTab, label: t('admin.dashboard.contact'), icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">{t('admin.title')}</h1>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            {t('admin.dashboard.logout')}
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="bg-white rounded-xl shadow-sm overflow-hidden">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-amber-50 text-amber-700 border-r-4 border-amber-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Products Tab */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">{t('admin.dashboard.products')}</h2>
                  <Button onClick={openAddProduct} className="bg-amber-600 hover:bg-amber-700 gap-2">
                    <Plus className="w-4 h-4" />
                    {t('admin.products.add')}
                  </Button>
                </div>

                {products.length === 0 ? (
                  <div className="bg-white rounded-xl p-12 text-center">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">{t('admin.products.noProducts')}</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                              {language === 'ar' ? 'الصورة' : 'Image'}
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                              {t('admin.products.name')}
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                              {t('admin.products.category')}
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                              {language === 'ar' ? 'الإجراءات' : 'Actions'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {products.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50">
                              <td className="px-4 py-3">
                                <img
                                  src={product.images[0] || '/images/placeholder.jpg'}
                                  alt={product.name[language]}
                                  className="w-12 h-12 object-cover rounded-lg"
                                />
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-medium text-gray-900">{product.name[language]}</p>
                                <p className="text-sm text-gray-500">{product.name[language === 'en' ? 'ar' : 'en']}</p>
                              </td>
                              <td className="px-4 py-3">
                                <span className="inline-block px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">
                                  {t(`products.categories.${product.category}`)}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex gap-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => openEditProduct(product)}
                                  >
                                    <Edit2 className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => confirmDelete(product.id)}
                                    className="text-red-600 hover:text-red-700"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Appreciation Tab */}
            {activeTab === 'appreciation' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">{t('admin.appreciation.title')}</h2>
                
                <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>{t('admin.appreciation.sectionTitle')} (English)</Label>
                      <Input
                        value={appreciationForm.title.en}
                        onChange={(e) => setAppreciationForm({
                          ...appreciationForm,
                          title: { ...appreciationForm.title, en: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label>{t('admin.appreciation.sectionTitle')} (العربية)</Label>
                      <Input
                        value={appreciationForm.title.ar}
                        onChange={(e) => setAppreciationForm({
                          ...appreciationForm,
                          title: { ...appreciationForm.title, ar: e.target.value }
                        })}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>{t('admin.appreciation.message')} (English)</Label>
                      <Textarea
                        value={appreciationForm.message.en}
                        onChange={(e) => setAppreciationForm({
                          ...appreciationForm,
                          message: { ...appreciationForm.message, en: e.target.value }
                        })}
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label>{t('admin.appreciation.message')} (العربية)</Label>
                      <Textarea
                        value={appreciationForm.message.ar}
                        onChange={(e) => setAppreciationForm({
                          ...appreciationForm,
                          message: { ...appreciationForm.message, ar: e.target.value }
                        })}
                        rows={4}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>{t('admin.appreciation.images')}</Label>
                    <div className="space-y-2 mt-2">
                      {appreciationForm.images.map((image, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={image}
                            onChange={(e) => updateAppreciationImage(index, e.target.value)}
                            placeholder={language === 'ar' ? 'رابط الصورة' : 'Image URL'}
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeAppreciationImage(index)}
                            className="text-red-600"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        onClick={addAppreciationImage}
                        className="gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        {t('admin.products.addImage')}
                      </Button>
                    </div>
                  </div>

                  <Button onClick={saveAppreciation} className="bg-amber-600 hover:bg-amber-700 gap-2">
                    <Save className="w-4 h-4" />
                    {t('admin.appreciation.save')}
                  </Button>
                </div>
              </div>
            )}

            {/* Brands Tab */}
            {activeTab === 'brands' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">{t('admin.brands.title')}</h2>
                
                <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>{t('admin.brands.sectionTitle')} (English)</Label>
                      <Input
                        value={brandsForm.title.en}
                        onChange={(e) => setBrandsForm({
                          ...brandsForm,
                          title: { ...brandsForm.title, en: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label>{t('admin.brands.sectionTitle')} (العربية)</Label>
                      <Input
                        value={brandsForm.title.ar}
                        onChange={(e) => setBrandsForm({
                          ...brandsForm,
                          title: { ...brandsForm.title, ar: e.target.value }
                        })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>{t('admin.brands.images')}</Label>
                    <div className="space-y-2 mt-2">
                      {brandsForm.images.map((image, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={image}
                            onChange={(e) => updateBrandImage(index, e.target.value)}
                            placeholder={`${language === 'ar' ? 'رابط صورة الماركة' : 'Brand Image URL'} ${index + 1}`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button onClick={saveBrands} className="bg-amber-600 hover:bg-amber-700 gap-2">
                    <Save className="w-4 h-4" />
                    {t('admin.brands.save')}
                  </Button>
                </div>
              </div>
            )}

            {/* Contact Tab */}
            {activeTab === 'contact' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">{t('admin.contact.title')}</h2>
                
                <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>{t('admin.contact.address')} (English)</Label>
                      <Input
                        value={contactForm.address.en}
                        onChange={(e) => setContactForm({
                          ...contactForm,
                          address: { ...contactForm.address, en: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label>{t('admin.contact.address')} (العربية)</Label>
                      <Input
                        value={contactForm.address.ar}
                        onChange={(e) => setContactForm({
                          ...contactForm,
                          address: { ...contactForm.address, ar: e.target.value }
                        })}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>{t('admin.contact.phone')}</Label>
                      <Input
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>{t('admin.contact.email')}</Label>
                      <Input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label>{t('admin.contact.mapLat')}</Label>
                      <Input
                        type="number"
                        step="any"
                        value={contactForm.mapLocation.lat}
                        onChange={(e) => setContactForm({
                          ...contactForm,
                          mapLocation: { ...contactForm.mapLocation, lat: parseFloat(e.target.value) }
                        })}
                      />
                    </div>
                    <div>
                      <Label>{t('admin.contact.mapLng')}</Label>
                      <Input
                        type="number"
                        step="any"
                        value={contactForm.mapLocation.lng}
                        onChange={(e) => setContactForm({
                          ...contactForm,
                          mapLocation: { ...contactForm.mapLocation, lng: parseFloat(e.target.value) }
                        })}
                      />
                    </div>
                    <div>
                      <Label>{t('admin.contact.mapZoom')}</Label>
                      <Input
                        type="number"
                        value={contactForm.mapLocation.zoom}
                        onChange={(e) => setContactForm({
                          ...contactForm,
                          mapLocation: { ...contactForm.mapLocation, zoom: parseInt(e.target.value) }
                        })}
                      />
                    </div>
                  </div>

                  <Button onClick={saveContact} className="bg-amber-600 hover:bg-amber-700 gap-2">
                    <Save className="w-4 h-4" />
                    {t('admin.contact.save')}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Modal */}
      <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? t('admin.products.edit') : t('admin.products.add')}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>{t('admin.products.name')} (English)</Label>
                <Input
                  value={productForm.name.en}
                  onChange={(e) => setProductForm({
                    ...productForm,
                    name: { ...productForm.name, en: e.target.value }
                  })}
                />
              </div>
              <div>
                <Label>{t('admin.products.name')} (العربية)</Label>
                <Input
                  value={productForm.name.ar}
                  onChange={(e) => setProductForm({
                    ...productForm,
                    name: { ...productForm.name, ar: e.target.value }
                  })}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>{t('admin.products.description')} (English)</Label>
                <Textarea
                  value={productForm.description.en}
                  onChange={(e) => setProductForm({
                    ...productForm,
                    description: { ...productForm.description, en: e.target.value }
                  })}
                  rows={3}
                />
              </div>
              <div>
                <Label>{t('admin.products.description')} (العربية)</Label>
                <Textarea
                  value={productForm.description.ar}
                  onChange={(e) => setProductForm({
                    ...productForm,
                    description: { ...productForm.description, ar: e.target.value }
                  })}
                  rows={3}
                />
              </div>
            </div>

            <div>
              <Label>{t('admin.products.category')}</Label>
              <Select
                value={productForm.category}
                onValueChange={(value) => setProductForm({ ...productForm, category: value as ProductCategory })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name[language]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>{t('admin.products.images')}</Label>
              <div className="space-y-2 mt-2">
                {productForm.images.map((image, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={image}
                      onChange={(e) => updateImageField(index, e.target.value)}
                      placeholder={language === 'ar' ? 'رابط الصورة' : 'Image URL'}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeImageField(index)}
                      className="text-red-600"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  onClick={addImageField}
                  className="gap-2"
                >
                  <Plus className="w-4 h-4" />
                  {t('admin.products.addImage')}
                </Button>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={saveProduct} className="bg-amber-600 hover:bg-amber-700 gap-2">
                <Save className="w-4 h-4" />
                {t('admin.products.save')}
              </Button>
              <Button variant="outline" onClick={() => setIsProductModalOpen(false)}>
                {t('admin.products.cancel')}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{language === 'ar' ? 'تأكيد الحذف' : 'Confirm Delete'}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.products.confirmDelete')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('admin.products.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              {t('admin.products.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
