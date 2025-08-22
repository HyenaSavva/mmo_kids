import { supabase } from "@/shared/api/supabase";
import { supabaseApi } from "@/shared/api/supabase-api";
import type {
  AuthResponse,
  AuthUser,
  SignInData,
  SignUpData,
} from "../model/auth-types";
import type { AuthError, Session } from "@supabase/supabase-js";

const handleSupabaseError = (error: AuthError, defaultMessage: string) => ({
  error: {
    status: error?.code || 400,
    message: error?.message || defaultMessage,
  },
});

export const authApi = supabaseApi.injectEndpoints({
  endpoints: (build) => ({
    signIn: build.mutation<AuthResponse, SignInData>({
      queryFn: async ({ email, password }) => {
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) return handleSupabaseError(error, error.message);

          return {
            data: {
              user: data.user as AuthUser,
              message: "Sign in successful",
            },
          };
        } catch (error) {
          return handleSupabaseError(error as AuthError, "Sign in failed");
        }
      },
      invalidatesTags: ["Profile", "Auth"],
    }),

    signUp: build.mutation<AuthResponse, SignUpData>({
      queryFn: async ({ email, password }) => {
        try {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
          });
          if (error) return handleSupabaseError(error, error.message);
          return {
            data: {
              user: data.user as AuthUser,
              message: "Account created successfully",
            },
          };
        } catch (error) {
          return handleSupabaseError(error as AuthError, "Sign up failed");
        }
      },
      invalidatesTags: ["Profile", "Auth"],
    }),

    signOut: build.mutation<{ message: string }, void>({
      queryFn: async () => {
        try {
          const { error } = await supabase.auth.signOut();
          if (error) return handleSupabaseError(error, "Sign out failed");
          return { data: { message: "Signed out successfully" } };
        } catch (error) {
          return handleSupabaseError(error as AuthError, "Sign out failed");
        }
      },
      invalidatesTags: ["Profile", "Auth"],
    }),

    sendPasswordReset: build.mutation<{ message: string }, string>({
      queryFn: async (email) => {
        try {
          const { error } = await supabase.auth.resetPasswordForEmail(email);
          if (error)
            return handleSupabaseError(
              error,
              "Failed to send password reset email"
            );
          return { data: { message: "Password reset email sent" } };
        } catch (error) {
          return handleSupabaseError(
            error as AuthError,
            "Failed to send password reset email"
          );
        }
      },
    }),
    getSession: build.query<Session | null, void>({
      queryFn: async () => {
        try {
          const { data } = await supabase.auth.getSession();
          return { data: data.session || null };
        } catch (error) {
          return handleSupabaseError(
            error as AuthError,
            "Failed to get session"
          );
        }
      },
    }),
  }),
});

export const {
  useSignInMutation,
  useSignUpMutation,
  useSignOutMutation,
  useSendPasswordResetMutation,
  useGetSessionQuery,
} = authApi;

// Auth state listener pentru Supabase
export const onAuthStateChanged = (
  callback: (user: AuthUser | null) => void
) => {
  return supabase.auth.onAuthStateChange((_event, session) => {
    const user = session?.user || null;
    callback(user as unknown as AuthUser | null);
  });
};
