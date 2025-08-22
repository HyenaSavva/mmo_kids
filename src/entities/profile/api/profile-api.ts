import { supabase } from "@/shared/api/supabase";
import { supabaseApi } from "@/shared/api/supabase-api";

export const profileApi = supabaseApi.injectEndpoints({
  endpoints: (build) => ({
    getProfileById: build.query<ProfileType, string>({
      queryFn: async (userId: string) => {
        try {
          const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .single();

          if (error) {
            return {
              error: {
                status: error.code === "PGRST116" ? 404 : 500,
                message:
                  error.code === "PGRST116" ? "Profile not found" : error.message,
              },
            };
          }

          return { data: data as ProfileType };
        } catch (error) {
          return {
            error: {
              status: 500,
              message: error instanceof Error ? error.message : "Unknown error",
            },
          };
        }
      },
      providesTags: (_result, _error, id) => [{ type: "Profile" as const, id }],
      keepUnusedDataFor: 600,
    }),

    getProfileByEmail: build.query<ProfileType, string>({
      queryFn: async (_email: string) => {
        try {
          return {
            error: {
              status: 501,
              message:
                "getProfileByEmail not implemented - profiles table doesn't have email field",
            },
          };
        } catch (error) {
          return {
            error: {
              status: 500,
              message: error instanceof Error ? error.message : "Unknown error",
            },
          };
        }
      },
      providesTags: (_result, _error, email) => [
        { type: "Profile" as const, id: email },
      ],
    }),

    createProfile: build.mutation<ProfileType, CreateProfileType>({
      queryFn: async (userData: CreateProfileType) => {
        try {
          const newUser = {
            ...userData,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };

          const { data, error } = await supabase
            .from("profiles")
            .insert([newUser])
            .select()
            .single();

          if (error) {
            return {
              error: {
                status: 500,
                message: error.message,
              },
            };
          }

          return { data: data as ProfileType };
        } catch (error) {
          return {
            error: {
              status: 500,
              message: error instanceof Error ? error.message : "Unknown error",
            },
          };
        }
      },
      invalidatesTags: ["Profile"],
    }),

    updateProfile: build.mutation<ProfileType, UpdateProfileType>({
      queryFn: async ({ id, ...profileData }: UpdateProfileType) => {
        try {
          const updateData = {
            ...profileData,
            updated_at: new Date().toISOString(),
          };

          if (!id) {
            return {
              error: {
                status: 400,
                message: "ID is required for user update",
              },
            };
          }

          const { data, error } = await supabase
            .from("profiles")
            .update(updateData)
            .eq("id", id)
            .select()
            .single();

          if (error) {
            return {
              error: {
                status: error.code === "PGRST116" ? 404 : 500,
                message:
                  error.code === "PGRST116" ? "Profile not found" : error.message,
              },
            };
          }

          return { data: data as ProfileType };
        } catch (error) {
          return {
            error: {
              status: 500,
              message: error instanceof Error ? error.message : "Unknown error",
            },
          };
        }
      },
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Profile" as const, id },
      ],
    }),

    deleteProfile: build.mutation<{ id: string }, string>({
      queryFn: async (userId: string) => {
        try {
          const { error } = await supabase
            .from("profiles")
            .delete()
            .eq("id", userId);

          if (error) {
            return {
              error: {
                status: 500,
                message: error.message,
              },
            };
          }

          return { data: { id: userId } };
        } catch (error) {
          return {
            error: {
              status: 500,
              message: error instanceof Error ? error.message : "Unknown error",
            },
          };
        }
      },
      invalidatesTags: (_result, _error, id) => [{ type: "Profile" as const, id }],
    }),
  }),
});

export const {
  useGetProfileByIdQuery,
  useGetProfileByEmailQuery,
  useCreateProfileMutation,
  useUpdateProfileMutation,
  useDeleteProfileMutation,
} = profileApi;
