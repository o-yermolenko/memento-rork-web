import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for profiles table
// Note: Keep in sync with 02_Funnels/Memento_3/src/lib/supabase/admin.ts
export interface UserProfile {
  id: string;
  email: string;
  display_name?: string;
  bucket?: string;
  schema_type?: string;
  quiz_answers?: Record<string, unknown>;
  sessions_completed: number;
  current_streak: number;
  last_session_date?: string;
  deep_dives_unlocked: boolean;
  stripe_customer_id?: string;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}
