import { useState, useEffect, useCallback } from 'react';
import { verifyAdmin } from '@/store';

const STORAGE_KEY = 'spices_admin_session';

export const useAdmin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem(STORAGE_KEY);
    if (session === 'true') {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    const isValid = verifyAdmin(username, password);
    if (isValid) {
      setIsAuthenticated(true);
      localStorage.setItem(STORAGE_KEY, 'true');
    }
    return isValid;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    isAuthenticated,
    isLoading,
    login,
    logout
  };
};
