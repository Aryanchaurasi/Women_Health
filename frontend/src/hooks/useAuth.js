import { useState, useEffect } from 'react';

// Simple auth store without Zustand dependency
const authStore = {
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  listeners: new Set(),
  
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  },
  
  notify() {
    this.listeners.forEach(listener => listener());
  },
  
  login(userData, token) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    this.user = userData;
    this.token = token;
    this.isAuthenticated = true;
    this.notify();
  },
  
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.user = null;
    this.token = null;
    this.isAuthenticated = false;
    this.notify();
  },
  
  updateUser(userData) {
    const updatedUser = { ...this.user, ...userData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    this.user = updatedUser;
    this.notify();
  }
};

export const useAuthStore = () => {
  const [, forceUpdate] = useState({});
  
  useEffect(() => {
    const unsubscribe = authStore.subscribe(() => {
      forceUpdate({});
    });
    return unsubscribe;
  }, []);
  
  return {
    user: authStore.user,
    token: authStore.token,
    isAuthenticated: authStore.isAuthenticated,
    login: authStore.login.bind(authStore),
    logout: authStore.logout.bind(authStore),
    updateUser: authStore.updateUser.bind(authStore)
  };
};