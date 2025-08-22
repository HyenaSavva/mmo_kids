import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { profileSlice } from "@/entities/profile";
import { authSlice } from "@/entities/auth";
import { supabaseApi } from "@/shared/api/supabase-api";

const mainReducer = combineReducers({
  [authSlice.name]: authSlice.reducer,
  [profileSlice.name]: profileSlice.reducer,
  [supabaseApi.reducerPath]: supabaseApi.reducer,
});

export const store = configureStore({
  reducer: mainReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(supabaseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
