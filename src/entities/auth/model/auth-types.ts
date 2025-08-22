import type {
  User as SupabaseUser,
  Session as SupabaseSession,
} from "@supabase/supabase-js";

export interface AuthUser extends SupabaseUser {}

export interface Session extends SupabaseSession {}

export interface SignInData {
  email: string;
  password: string;
}

export interface SignUpData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: AuthUser;
  message: string;
}
