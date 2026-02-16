import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Debug log to see exactly what is being passed
console.log("Connecting to URL:", supabaseUrl); 

if (!supabaseUrl || !supabaseUrl.startsWith('https')) {
  console.error("CRITICAL: supabaseUrl is invalid or missing in .env");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);