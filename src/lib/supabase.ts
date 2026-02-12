import {createClient} from '@supabase/supabase-js';
import {SUPABASE_CONFIG} from '../config/supabase';

const {url, anonKey} = SUPABASE_CONFIG;

// Check if Supabase is properly configured
const isValidUrl = (url: string): boolean => {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch {
    return false;
  }
};

// Only create client if configuration is valid
let supabase: ReturnType<typeof createClient> | null = null;

if (url && anonKey && isValidUrl(url) && anonKey !== 'your_supabase_anon_key') {
  supabase = createClient(url, anonKey);
} else {
  console.warn(
    '⚠️ Supabase is not configured. Please update src/config/supabase.ts with your Supabase credentials.',
  );
}

export {supabase};
