/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder-stayora.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);


/**
 * Storage Path Helper
 * Follows strict Stayora storage structure:
 * hotels/{hotelId}/logo/
 * hotels/{hotelId}/cover/
 * hotels/{hotelId}/gallery/
 * hotels/{hotelId}/rooms/
 * hotels/{hotelId}/documents/
 */
export const getStoragePath = (hotelId: string, category: 'logo' | 'cover' | 'gallery' | 'rooms' | 'documents', filename: string) => {
  return `hotels/${hotelId}/${category}/${filename}`;
};
