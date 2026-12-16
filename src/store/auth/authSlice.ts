import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthUser } from "../../firebase/providers";

export type AuthStatus = "checking" | "not-authenticated" | "authenticated";

export interface AuthState {
  status: AuthStatus;
  uid: string | null;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  errorMessage?: string | null;
}

const initialState: AuthState = {
  status: "checking", //checking not-authenticated authenticated
  uid: null,
  email: null,
  displayName: null,
  photoURL: null,
  errorMessage: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, { payload }: PayloadAction<AuthUser>) => {
      state.status = "authenticated"; //checking not-authenticated authenticated
      state.uid = payload.uid;
      state.email = payload.email;
      state.displayName = payload.displayName;
      state.photoURL = payload.photoURL;
      state.errorMessage = null;
    },
    logout: (
      state,
      { payload }: PayloadAction<{ errorMessage?: string } | undefined>,
    ) => {
      state.status = "not-authenticated"; //checking not-authenticated authenticated
      state.uid = null;
      state.email = null;
      state.displayName = null;
      state.photoURL = null;
      state.errorMessage = payload?.errorMessage;
    },
    checkingCredentials: (state) => {
      state.status = "checking";
    },
  },
});

// Action creators are generated for each case reducer function
export const { login, logout, checkingCredentials } = authSlice.actions;
