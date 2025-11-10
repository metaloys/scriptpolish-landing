// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

// !! REPLACE WITH YOUR PUBLIC KEYS !!
const supabaseUrl = 'https://paizezyrdsrrxqkbjkrq.supabase.co'; // From your Supabase dashboard
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBhaXplenlyZHNycnhxa2Jqa3JxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4MDA4OTQsImV4cCI6MjA3ODM3Njg5NH0.JW0keN2F_0k_ePUwIgoFMcBwR40JW5gaAm3jfjQUVe4'; // The public 'anon' key

export const supabase = createClient(supabaseUrl, supabaseAnonKey);