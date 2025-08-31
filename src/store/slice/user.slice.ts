import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ProfileState = {
  id?: string;
  name?: string;
  email?: string;
  avatar?: string;
  // If backend adds new fields, TS will allow dynamic keys
  [key: string]: any;
};

const initialState: ProfileState = {};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<ProfileState>) => {
      // Merge with old state so new properties are updated without losing old ones
      return { ...state, ...action.payload };
    },
    clearProfile: () => {
      return {};
    },
  },
});

export const { setProfile, clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
