import Constants from 'expo-constants';

/**
 * Supabase Configuration
 * 
 * Reads from environment variables via Expo Constants.
 * Set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file.
 */

export const SUPABASE_CONFIG = {
  url: Constants.expoConfig?.extra?.supabaseUrl || '',
  anonKey: Constants.expoConfig?.extra?.supabaseAnonKey || '',
};
