import React, { createContext, useMemo, useState } from "react";

export const AuthContext = createContext(null);


function decodeJwt(token) {
  try {
    const payload = token.split(".")[1];
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);

  
  const user = token ? decodeJwt(token) : null; 

  const value = useMemo(
    () => ({
      token,
      user,
      signIn: (t) => setToken(t),
      signOut: () => setToken(null),
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}