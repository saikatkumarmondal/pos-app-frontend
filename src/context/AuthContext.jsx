import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on initial boot
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    try {
      if (savedUser && savedUser !== "undefined" && token) {
        setUser(JSON.parse(savedUser));
      } else {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setUser(null);
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      setUser(null);
    }

    setLoading(false);
  }, []);

  // REGISTER: POST http://localhost:3000/auth/register
  const register = async (userData) => {
    try {
      const response = await api.post("/auth/register", userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  // LOGIN: POST http://localhost:3000/auth/login
  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", { email, password });
      console.log("API Response:", response.data); // 👈 ADD THIS DEBUG LINE

      const { access_token, user: userData } = response.data;

      console.log("Extracted:", { access_token, userData }); // 👈 ADD THIS DEBUG LINE

      if (access_token) {
        localStorage.setItem("token", access_token);

        // If userData exists, save it. Otherwise save a basic user object
        if (userData) {
          localStorage.setItem("user", JSON.stringify(userData));
          setUser(userData);
        } else {
          // Fallback: create a basic user object if backend doesn't return user
          const basicUser = { email };
          localStorage.setItem("user", JSON.stringify(basicUser));
          setUser(basicUser);
        }
      } else {
        throw new Error("No access token in response");
      }

      return response.data;
    } catch (error) {
      console.error("Login error details:", error); // 👈 ADD THIS DEBUG LINE
      throw error.response?.data?.message || "Login failed";
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
