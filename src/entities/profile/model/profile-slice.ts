import { createSlice } from "@reduxjs/toolkit";

const initialState: { profile: ProfileType | null } = {
  profile: null,
};

export const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {},
});
