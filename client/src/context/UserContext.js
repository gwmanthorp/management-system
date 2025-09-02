// UserContext.js
import React, { createContext, useState, useContext } from "react";
import Cookies from "js-cookie";

// Create a context for user authentication
export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [username, setUsername] = useState(
    () => Cookies.get("username") || null
  );
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Cookies.get("isLoggedIn") === "true"
  );
  const [level, setLevel] = useState(() => Cookies.get("level"));

  const login = (name, lvl) => {
    setUsername(name);
    setIsLoggedIn(true);
    setLevel(lvl);
    Cookies.set("username", name, { expires: 1 }); // Expires in 1 day
    Cookies.set("isLoggedIn", "true", { expires: 1 });
    Cookies.set("level", lvl, { expires: 1 });
  };

  const logout = () => {
    setUsername(null);
    setIsLoggedIn(false);
    setLevel(null);
    Cookies.remove("username");
    Cookies.remove("isLoggedIn");
    Cookies.remove("level");
  };

  return (
    <UserContext.Provider
      value={{ username, isLoggedIn, level, login, logout }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
