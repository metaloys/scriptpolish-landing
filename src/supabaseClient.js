// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

// This reads the keys from Vercel's Environment Variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Fallback for local development (in case Vercel env vars aren't set locally)
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase keys not found in .env. Using fallback. (This is OK in dev)");
  // You can add your keys here for local testing if you want
  // const localUrl = 'YOUR_SUPABASE_URL_HERE';
  // const localKey = 'YOUR_SUPABASE_ANON_KEY_HERE';
  // export const supabase = createClient(localUrl, localKey);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);