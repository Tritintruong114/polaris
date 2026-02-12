# Polaris

A React Native application with Supabase integration.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure Supabase:
   - Open `src/config/supabase.ts`
   - Replace `your_supabase_project_url` and `your_supabase_anon_key` with your actual Supabase credentials
   - You can find these values in your [Supabase project settings](https://app.supabase.com/project/_/settings/api)

## Running the App

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

## Project Structure

```
polaris/
├── src/
│   ├── config/
│   │   └── supabase.ts    # Supabase configuration (update with your credentials)
│   └── lib/
│       └── supabase.ts    # Supabase client instance
├── App.tsx                 # Main app component
└── index.js                # App entry point
```

## Supabase Configuration

The Supabase client is configured in `src/lib/supabase.ts` and can be imported throughout your app:

```typescript
import {supabase} from './src/lib/supabase';
```
