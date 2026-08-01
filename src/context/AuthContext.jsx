import { createContext, useState } from "react";
import {getCurrentUser,saveCurrentUser,logoutUser,} from "../utils/storage";
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getCurrentUser());
  const login = (userData) => {setUser(userData);saveCurrentUser(userData);};
  const logout = () => {setUser(null);logoutUser();};
  const value = {user,login,logout,isAuthenticated: user !== null,};
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};