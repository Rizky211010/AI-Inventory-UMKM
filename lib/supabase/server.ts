// Supabase Client untuk Server Components & API Routes
// Gunakan ini di Server Components atau Route Handlers

import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Server client dengan service role (untuk operasi admin)
export function getSupabaseAdmin() {
  if (!supabaseServiceKey) {
    console.warn('[Supabase] SERVICE_ROLE_KEY tidak tersedia, menggunakan anon key');
  }
  
  return createClient<Database>(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseServiceKey || supabaseAnonKey || 'placeholder-key',
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

// Server client dengan anon key (untuk operasi user-scoped)
export function getSupabaseServer() {
  return createClient<Database>(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder-key',
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
