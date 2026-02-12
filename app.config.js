require('dotenv').config();

export default {
  expo: {
    name: 'Polaris',
    slug: 'polaris',
    version: '0.0.1',
    orientation: 'portrait',
    userInterfaceStyle: 'light',
    splash: {
      backgroundColor: '#ffffff',
      resizeMode: 'contain',
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.polaris.app',
    },
    android: {
      package: 'com.polaris.app',
    },
    extra: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
    },
  },
};
