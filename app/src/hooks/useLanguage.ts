import { useState, useEffect, useCallback } from 'react';
import type { Language } from '@/types';
import { t as translate } from '@/i18n';

const STORAGE_KEY = 'spices_language';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Language;
    if (stored && (stored === 'en' || stored === 'ar')) {
      setLanguage(stored);
    }
    setIsReady(true);
  }, []);

  const toggleLanguage = useCallback(() => {
    const newLang: Language = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
    localStorage.setItem(STORAGE_KEY, newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  }, [language]);

  const setLang = useCallback((lang: Language) => {
    setLanguage(lang);
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, []);

  const t = useCallback(
    (key: string) => translate(key, language),
    [language]
  );

  return {
    language,
    toggleLanguage,
    setLanguage: setLang,
    t,
    isReady,
    isRTL: language === 'ar'
  };
};
