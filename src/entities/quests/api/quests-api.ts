import { supabase } from "@/shared/api/supabase";
import { supabaseApi } from "@/shared/api/supabase-api";

export const questsApi = supabaseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllQuests: build.query<QuestType[], void>({
      queryFn: async () => {
        try {
          const { data, error } = await supabase
            .from("quests")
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

          return { data };
        } catch (error) {
          return {
            error: {
              status: 500,
              message: error instanceof Error ? error.message : "Unknown error",
            },
          };
        }
      },
      providesTags: ["MainQuests"],
    }),
    createQuest: build.mutation<QuestType, CreateQuestType>({
      queryFn: async (questData) => {
        try {
          const { data, error } = await supabase
            .from("quests")
            .insert([
              {
                ...questData,
                created_at: new Date().toISOString(),
              },
            ])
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

          return { data };
        } catch (error) {
          return {
            error: {
              status: 500,
              message: error instanceof Error ? error.message : "Unknown error",
            },
          };
        }
      },
      invalidatesTags: ["MainQuests"],
    }),
  }),
});

export const { useGetAllQuestsQuery, useCreateQuestMutation } = questsApi;
