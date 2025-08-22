import { supabase } from "@/shared/api/supabase";
import { supabaseApi } from "@/shared/api/supabase-api";

export const familiesApi = supabaseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllFamilies: build.query<FamiliesType, void>({
      queryFn: async () => {
        try {
          const { data, error } = await supabase
            .from("families")
            .select("*")
            .order("created_at", { ascending: false });

          if (error) {
            return {
              error: {
                status: 500,
                message: error.message,
              },
            };
          }

          return { data: data as FamiliesType };
        } catch (error) {
          return {
            error: {
              status: 500,
              message: error instanceof Error ? error.message : "Unknown error",
            },
          };
        }
      },
      providesTags: ["Families"],
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useGetAllFamiliesQuery } = familiesApi;
