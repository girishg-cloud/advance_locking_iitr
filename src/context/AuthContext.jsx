import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getUserProfile, loginUser, logoutUser, signupUser, subscribeAuthState } from "../firebase/auth";

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState("user");
  const [authReady, setAuthReady] = useState(false);

  async function signup(email, password, displayName) {
    return signupUser({ email, password, displayName });
  }

  function login(email, password) {
    return loginUser(email, password);
  }

  function logout() {
    return logoutUser();
  }

  useEffect(() => {
    const unsubscribe = subscribeAuthState(async (user) => {
      setCurrentUser(user);

      if (user) {
        const profile = await getUserProfile(user.uid);
        setUserRole(profile?.role || "user");
      } else {
        setUserRole("user");
      }

      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  const value = useMemo(
    () => ({ currentUser, userRole, authReady, signup, login, logout }),
    [currentUser, userRole, authReady]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
