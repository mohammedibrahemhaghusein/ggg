import { useState, useEffect, useCallback } from 'react';
import type { Product, ProductCategory, AppreciationSection, BrandsSection, ContactInfo } from '@/types';
import * as store from '@/store';

export const useStore = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [appreciation, setAppreciation] = useState<AppreciationSection | null>(null);
  const [brands, setBrands] = useState<BrandsSection | null>(null);
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    store.initializeStore();
    refreshData();
    setIsLoaded(true);
  }, []);

  const refreshData = () => {
    setProducts(store.getProducts());
    setAppreciation(store.getAppreciationSection());
    setBrands(store.getBrandsSection());
    setContact(store.getContactInfo());
  };

  const addProduct = useCallback((product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct = store.addProduct(product);
    refreshData();
    return newProduct;
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    const updated = store.updateProduct(id, updates);
    refreshData();
    return updated;
  }, []);

  const deleteProduct = useCallback((id: string) => {
    const result = store.deleteProduct(id);
    refreshData();
    return result;
  }, []);

  const updateAppreciation = useCallback((updates: Partial<AppreciationSection>) => {
    const updated = store.updateAppreciationSection(updates);
    setAppreciation(updated);
    return updated;
  }, []);

  const updateBrands = useCallback((updates: Partial<BrandsSection>) => {
    const updated = store.updateBrandsSection(updates);
    setBrands(updated);
    return updated;
  }, []);

  const updateContact = useCallback((updates: Partial<ContactInfo>) => {
    const updated = store.updateContactInfo(updates);
    setContact(updated);
    return updated;
  }, []);

  const getProductsByCategory = useCallback((category: ProductCategory) => {
    return products.filter(p => p.category === category);
  }, [products]);

  return {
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
    updateContact,
    getProductsByCategory,
    refreshData
  };
};
