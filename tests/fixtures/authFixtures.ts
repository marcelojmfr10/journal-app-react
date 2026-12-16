import type { AuthUser } from "../../src/firebase/providers";
import type { AuthState } from "../../src/store/auth/authSlice";

export const initialState: AuthState = {
  status: "checking", //checking not-authenticated authenticated
  uid: null,
  email: null,
  displayName: null,
  photoURL: null,
  errorMessage: null,
};

export const authenticatedState: AuthState = {
  status: "authenticated", //checking not-authenticated authenticated
  uid: "123abc",
  email: "demo@google.com",
  displayName: "Demo User",
  photoURL: "https://foto.jpg",
  errorMessage: null,
};

export const notAuthenticatedState: AuthState = {
  status: "not-authenticated", //checking not-authenticated authenticated
  uid: null,
  email: null,
  displayName: null,
  photoURL: null,
  errorMessage: null,
};

export const demoUser: AuthUser = {
  uid: "123abc",
  email: "demo@google.com",
  displayName: "Demo User",
  photoURL: "https://foto.jpg",
};
