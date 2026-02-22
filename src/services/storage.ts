import { supabase } from './supabase';

export const uploadImage = async (file: File, path: string, bucket: 'restaurant-images' | 'product-images'): Promise<string> => {
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: true
  });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
};
