import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import apiClient from '../api/axiosInstance.jsx';

const AuthContext = createContext(undefined);

const storageKey = 'pc_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    if (typeof window === 'undefined') return null;
    try {
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      if (user) {
        localStorage.setItem(storageKey, JSON.stringify(user));
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const refreshFavorites = useCallback(async () => {
    if (!user || user.role !== 'adopter') {
      setFavorites([]);
      return;
    }

    try {
      const { data } = await apiClient.get('/favorites');
      const favoriteIds = data.map((pet) => pet._id);
      setFavorites(favoriteIds);
    } catch {
      setFavorites([]);
    }
  }, [user]);

  useEffect(() => {
    if (user?.role === 'adopter') {
      refreshFavorites();
    } else {
      setFavorites([]);
    }
  }, [user, refreshFavorites]);

  const login = useCallback((data) => {
    setUser(data);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setFavorites([]);
  }, []);

  const addFavoriteId = useCallback((petId) => {
    setFavorites((prev) => (prev.includes(petId) ? prev : [...prev, petId]));
  }, []);

  const removeFavoriteId = useCallback((petId) => {
    setFavorites((prev) => prev.filter((id) => id !== petId));
  }, []);

  const value = useMemo(
    () => ({
      user,
      favorites,
      isAuthenticated: Boolean(user),
      login,
      logout,
      refreshFavorites,
      addFavoriteId,
      removeFavoriteId,
    }),
    [user, favorites, login, logout, refreshFavorites, addFavoriteId, removeFavoriteId]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

