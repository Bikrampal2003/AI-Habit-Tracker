import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios.js";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
  try {
    const raw = localStorage.getItem("user");
    return raw && raw !== "undefined"
      ? JSON.parse(raw)
      : null;
  } catch {
    return null;
  }
});
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    setLoading(false);
    return;
  }

  api
    .get("/me")
    .then((res) => {
      setUser(res.data.user);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );
    })
    .catch(() => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    })
    .finally(() => setLoading(false));
}, []);

//   useEffect(() => {
//   setLoading(false);
// }, []);
  const login = async (email, password) => {
    const res = await api.post("/login", { email, password });
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data.user;
  };

  const register = async (name, email, password) => {
  const res = await api.post("/register", {
    name,
    email,
    password,
  });

  return res.data;
};

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const updateUser = (u) => {
    setUser(u);
    localStorage.setItem("user", JSON.stringify(u));
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
