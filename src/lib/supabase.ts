import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Supabase is optional: the app keeps working on localStorage when these
// env vars are not set. Never hard-code a project URL or key here — set
// VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env (local) and in
// Netlify → Site settings → Environment variables (deployed site).
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

// The one email allowed to create the Super Admin account and sign in as
// Super Admin. Not a secret, just an allowlist — change it if ownership changes.
export const SUPER_ADMIN_EMAIL = '222nexoramedia@gmail.com';

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;
