import {
  loginWithEmailPassword,
  logoutFirebase,
  signInWithGoogle,
} from "../../../src/firebase/providers";
import {
  checkingCredentials,
  login,
  logout,
} from "../../../src/store/auth/authSlice";
import {
  checkingAuthentication,
  startGoogleSignIn,
  startLoginWithEmailPassword,
  startLogout,
} from "../../../src/store/auth/thunks";
import { clearNotesLogout } from "../../../src/store/journal/journalSlice";
import { demoUser } from "../../fixtures/authFixtures";

jest.mock("../../../src/firebase/providers");

const mockSignInWithGoogle = jest.mocked(signInWithGoogle);
const mockLoginWithEmailPassword = jest.mocked(loginWithEmailPassword);

describe("Pruebas en authThunks", () => {
  const dispatch = jest.fn();
  const getState = jest.fn();

  beforeEach(() => jest.clearAllMocks());

  test("Debe de invocar el checkingCredentials", async () => {
    await checkingAuthentication()(dispatch, getState, undefined);
    expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
  });

  test("startGoogleSignIn debe de llamar checkingCredentials y login", async () => {
    const loginData = { ok: true as const, ...demoUser };
    mockSignInWithGoogle.mockResolvedValue(loginData);

    await startGoogleSignIn()(dispatch, getState, undefined);

    expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
    expect(dispatch).toHaveBeenCalledWith(login(loginData));
  });

  test("startGoogleSignIn debe de llamar checkingCredentials y logout - error", async () => {
    const loginData = { ok: false as const, errorMessage: "un error en google" };
    mockSignInWithGoogle.mockResolvedValue(loginData);

    await startGoogleSignIn()(dispatch, getState, undefined);

    expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
    expect(dispatch).toHaveBeenCalledWith(
      logout({ errorMessage: loginData.errorMessage }),
    );
  });

  test("startLoginWithEmailPassword debe de llamar checkingCredentials y login", async () => {
    const loginData = { ok: true as const, ...demoUser };
    const formData = { email: "demo@google.com", password: "123456" };

    mockLoginWithEmailPassword.mockResolvedValue(loginData);

    await startLoginWithEmailPassword(formData)(dispatch, getState, undefined);

    expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
    expect(dispatch).toHaveBeenCalledWith(login({ ...demoUser }));
  });

  test("startLogout debe de llamar logoutFirebase, clearNotes y logout", async () => {
    await startLogout()(dispatch, getState, undefined);

    expect(logoutFirebase).toHaveBeenCalled();
    expect(dispatch).toHaveBeenCalledWith(clearNotesLogout());
    expect(dispatch).toHaveBeenCalledWith(logout({}));
  });
});
