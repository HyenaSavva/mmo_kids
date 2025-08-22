import type { Database } from "./database.types";

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];

export type Inserts<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];

export type Updates<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

export type Family = Tables<"families">;
export type Profile = Tables<"profiles">;
export type MainQuest = Tables<"main_quests">;
export type Quest = Tables<"quests">;

export type Families = Family[];
export type Profiles = Profile[];
export type MainQuests = MainQuest[];
export type Quests = Quest[];

export type CreateFamily = Inserts<"families">;
export type CreateProfile = Inserts<"profiles">;
export type CreateMainQuest = Inserts<"main_quests">;
export type CreateQuest = Inserts<"quests">;

export type UpdateFamily = Updates<"families">;
export type UpdateProfile = Updates<"profiles">;
export type UpdateMainQuest = Updates<"main_quests">;
export type UpdateQuest = Updates<"quests">;
