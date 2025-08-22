import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";

export const supabaseApi = createApi({
  reducerPath: "supabaseApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["MainQuests", "Profile", "Families", "Auth"],
  refetchOnMountOrArgChange: false,
  refetchOnReconnect: true,
  endpoints: () => ({}),
});
