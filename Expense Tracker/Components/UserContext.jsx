import React from "react";

import { useContext, createContext } from "react";

export const UserContext = React.createContext();

export const UserProvider = UserContext.Provider;

export function useUserContext() {
  return useContext(UserContext);
}
