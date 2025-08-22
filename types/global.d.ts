import type { Database } from "../src/shared/types/database.types";
import type {
  Family,
  Families,
  MainQuest,
  MainQuests,
  CreateFamily,
  CreateMainQuest,
  UpdateFamily,
  UpdateMainQuest,
  Quest,
  Quests,
} from "../src/shared/types/supabase.types";

declare global {
  // Redux types
  type RootState = import("../src/app/app-store").RootState;
  type AppDispatch = import("../src/app/app-store").AppDispatch;

  // Supabase Database type
  type DatabaseType = Database;

  type FamilyType = Family;
  type FamiliesType = Families;
  type MainQuestType = MainQuest;
  type MainQuestsType = MainQuests;
  type QuestType = Quest;
  type QuestsType = Quests;

  // CRUD types
  type CreateFamilyType = CreateFamily;
  type UpdateFamilyType = UpdateFamily;

  type CreateMainQuestType = CreateMainQuest;
  type UpdateMainQuestType = UpdateMainQuest;

  type CreateQuestType = CreateQuest;
  type UpdateQuestType = UpdateQuest;

  type ProfileType = Database["public"]["Tables"]["profiles"]["Row"];
  type CreateProfileType = Database["public"]["Tables"]["profiles"]["Insert"];
  type UpdateProfileType = Database["public"]["Tables"]["profiles"]["Update"];
}

export {};
