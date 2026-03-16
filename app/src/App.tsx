import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { ProductsPage } from '@/pages/ProductsPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { AdminPage } from '@/pages/AdminPage';
import { useLanguage } from '@/hooks/useLanguage';
import { useStore } from '@/hooks/useStore';
import { useAdmin } from '@/hooks/useAdmin';
import { initializeStore } from '@/store';
import './App.css';

function App() {
  const { language, toggleLanguage, t, isReady } = useLanguage();
  const { 
    products, 
    appreciation, 
    brands, 
    contact, 
    isLoaded,
    addProduct,
    updateProduct,
    deleteProduct,
    updateAppreciation,
    updateBrands,
    updateContact
  } = useStore();
  const { isAuthenticated, login, logout } = useAdmin();

  useEffect(() => {
    initializeStore();
  }, []);

  // Set initial direction
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  if (!isReady || !isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Header 
          language={language} 
          toggleLanguage={toggleLanguage} 
          t={t} 
        />
        
        <main className="flex-1">
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  language={language} 
                  t={t} 
                  appreciation={appreciation}
                  brands={brands}
                />
              } 
            />
            <Route 
              path="/products" 
              element={
                <ProductsPage 
                  language={language} 
                  t={t}
                  products={products}
                />
              } 
            />
            <Route 
              path="/about" 
              element={
                <AboutPage 
                  language={language} 
                  t={t}
                />
              } 
            />
            <Route 
              path="/contact" 
              element={
                <ContactPage 
                  language={language} 
                  t={t}
                  contact={contact}
                />
              } 
            />
            <Route 
              path="/admin" 
              element={
                <AdminPage 
                  language={language}
                  t={t}
                  products={products}
                  appreciation={appreciation}
                  brands={brands}
                  contact={contact}
                  isAuthenticated={isAuthenticated}
                  login={login}
                  logout={logout}
                  addProduct={addProduct}
                  updateProduct={updateProduct}
                  deleteProduct={deleteProduct}
                  updateAppreciation={updateAppreciation}
                  updateBrands={updateBrands}
                  updateContact={updateContact}
                />
              } 
            />
          </Routes>
        </main>

        <Footer 
          language={language} 
          t={t} 
        />
      </div>
    </Router>
  );
}

export default App;
