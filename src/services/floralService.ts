import { isSupabaseConfigured, STORAGE_BUCKET, supabase } from '../lib/supabase';
import { SEED_GALLERY, SEED_PRODUCTS, SEED_SETTINGS } from '../data/seedData';
import { GalleryImage, Product, WebsiteSettings } from '../types';

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type.toLowerCase())) {
    return 'Please select a valid image format (JPG, JPEG, PNG, or WebP).';
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return 'Image size must be 5 MB or less.';
  }
  return null;
}

export async function uploadImageToStorage(
  file: File,
  folder: 'products' | 'gallery'
): Promise<string> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  if (!supabase || !isSupabaseConfigured) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to upload images to cloud storage.'
    );
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const fileName = `${folder}/${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);
  return data.publicUrl;
}

export async function fetchProducts(includeInactive = false): Promise<Product[]> {
  if (!supabase || !isSupabaseConfigured) {
    return includeInactive
      ? SEED_PRODUCTS
      : SEED_PRODUCTS.filter((p) => p.is_active);
  }

  let query = supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: true });

  if (!includeInactive) {
    query = query.eq('is_active', true);
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) {
    return includeInactive
      ? SEED_PRODUCTS
      : SEED_PRODUCTS.filter((p) => p.is_active);
  }

  return data.map((row) => ({
    ...row,
    price: Number(row.price),
  })) as Product[];
}

export async function fetchGalleryImages(
  includeHidden = false
): Promise<GalleryImage[]> {
  if (!supabase || !isSupabaseConfigured) {
    return includeHidden
      ? SEED_GALLERY
      : SEED_GALLERY.filter((g) => g.is_visible);
  }

  let query = supabase
    .from('gallery_images')
    .select('*')
    .order('display_order', { ascending: true });

  if (!includeHidden) {
    query = query.eq('is_visible', true);
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) {
    return includeHidden
      ? SEED_GALLERY
      : SEED_GALLERY.filter((g) => g.is_visible);
  }

  return data as GalleryImage[];
}

export async function fetchWebsiteSettings(): Promise<WebsiteSettings> {
  if (!supabase || !isSupabaseConfigured) {
    return SEED_SETTINGS;
  }

  const { data, error } = await supabase
    .from('website_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle();

  if (error || !data) {
    return SEED_SETTINGS;
  }

  return data as WebsiteSettings;
}

export async function createProduct(
  product: Omit<Product, 'id' | 'created_at' | 'updated_at'>
): Promise<Product> {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase must be configured to save products.');
  }

  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return { ...data, price: Number(data.price) } as Product;
}

export async function updateProduct(
  id: string,
  updates: Partial<Omit<Product, 'id' | 'created_at'>>
): Promise<Product> {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase must be configured to update products.');
  }

  const { data, error } = await supabase
    .from('products')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return { ...data, price: Number(data.price) } as Product;
}

export async function deleteProduct(id: string): Promise<void> {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase must be configured to delete products.');
  }

  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function createGalleryImage(
  image: Omit<GalleryImage, 'id' | 'created_at'>
): Promise<GalleryImage> {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase must be configured to add gallery images.');
  }

  const { data, error } = await supabase
    .from('gallery_images')
    .insert([image])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as GalleryImage;
}

export async function updateGalleryImage(
  id: string,
  updates: Partial<Omit<GalleryImage, 'id' | 'created_at'>>
): Promise<GalleryImage> {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase must be configured to update gallery images.');
  }

  const { data, error } = await supabase
    .from('gallery_images')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as GalleryImage;
}

export async function deleteGalleryImage(id: string): Promise<void> {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase must be configured to delete gallery images.');
  }

  const { error } = await supabase.from('gallery_images').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function updateWebsiteSettings(
  updates: Partial<Omit<WebsiteSettings, 'id'>>
): Promise<WebsiteSettings> {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase must be configured to update website settings.');
  }

  const { data, error } = await supabase
    .from('website_settings')
    .upsert({ id: 'default', ...updates, updated_at: new Date().toISOString() })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as WebsiteSettings;
}
