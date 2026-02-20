'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { verifyAdmin } from '@/lib/firebase';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Check if admin is logged in on mount
  useEffect(() => {
    const checkAuth = () => {
      const adminData = localStorage.getItem('admin');
      const adminToken = localStorage.getItem('adminToken');

      if (adminData && adminToken) {
        try {
          const parsedAdmin = JSON.parse(adminData);
          setAdmin(parsedAdmin);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Error parsing admin data:', error);
          localStorage.removeItem('admin');
          localStorage.removeItem('adminToken');
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  // Redirect to login if not authenticated on admin pages
  useEffect(() => {
    if (!isLoading && !isAuthenticated && pathname?.startsWith('/admin') && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [isLoading, isAuthenticated, pathname, router]);

  // Login function
  const login = async (username, password) => {
    try {
      const result = await verifyAdmin(username, password);

      if (result.success) {
        const adminData = result.data;
        const token = btoa(`${username}:${Date.now()}`); // Simple token generation

        setAdmin(adminData);
        setIsAuthenticated(true);

        localStorage.setItem('admin', JSON.stringify(adminData));
        localStorage.setItem('adminToken', token);

        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  // Logout function
  const logout = () => {
    setAdmin(null);
    setIsAuthenticated(false);
    localStorage.removeItem('admin');
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  // Check if user is admin
  const checkAuth = () => {
    return isAuthenticated;
  };

  // Get admin info
  const getAdminInfo = () => {
    return admin;
  };

  const value = {
    admin,
    isLoading,
    isAuthenticated,
    login,
    logout,
    checkAuth,
    getAdminInfo,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};