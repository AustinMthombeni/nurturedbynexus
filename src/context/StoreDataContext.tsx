import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SEED_GALLERY, SEED_PRODUCTS, SEED_SETTINGS } from '../data/seedData';
import {
  fetchGalleryImages,
  fetchProducts,
  fetchWebsiteSettings,
} from '../services/floralService';
import { GalleryImage, Product, WebsiteSettings } from '../types';

interface StoreDataContextValue {
  products: Product[];
  gallery: GalleryImage[];
  settings: WebsiteSettings;
  loading: boolean;
  refreshStoreData: () => Promise<void>;
}

const StoreDataContext = createContext<StoreDataContextValue | undefined>(
  undefined
);

export function StoreDataProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [gallery, setGallery] = useState<GalleryImage[]>(SEED_GALLERY);
  const [settings, setSettings] = useState<WebsiteSettings>(SEED_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshStoreData = useCallback(async () => {
    setLoading(true);
    try {
      const [prods, gal, sets] = await Promise.all([
        fetchProducts(false),
        fetchGalleryImages(false),
        fetchWebsiteSettings(),
      ]);
      setProducts(prods);
      setGallery(gal);
      setSettings(sets);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshStoreData();
  }, [refreshStoreData]);

  return (
    <StoreDataContext.Provider
      value={{ products, gallery, settings, loading, refreshStoreData }}
    >
      {children}
    </StoreDataContext.Provider>
  );
}

export function useStoreData() {
  const ctx = useContext(StoreDataContext);
  if (!ctx) throw new Error('useStoreData must be used within StoreDataProvider');
  return ctx;
}
