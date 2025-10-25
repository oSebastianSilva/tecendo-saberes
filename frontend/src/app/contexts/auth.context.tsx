"use client";

import { jwtDecode } from "jwt-decode";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface JwtPayload {
  sub: number;
  username: string;
  email: string;
  role: "ADMIN" | "USER";
  exp: number;
}

interface AuthContextType {
  isAuthenticated: boolean;
  userRole: "ADMIN" | "USER" | null;
  username: string | null;
  userId: number | null;
  login: (token: string) => void;
  logout: () => void;
  updateUsername: (newUsername: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<"ADMIN" | "USER" | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [userId, setUserId] = useState<number | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        if (decoded.exp * 1000 > Date.now()) {
          setIsAuthenticated(true);
          setUserRole(decoded.role);
          setUserId(decoded.sub);

          const storedUsername = localStorage.getItem("username");
          setUsername(storedUsername || decoded.username);
        } else {
          logout();
        }
      } catch (error) {
        console.log("Token inválido, limpando sessão:", error);
        logout();
      }
    }
  }, []);

  const login = (token: string) => {
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      localStorage.setItem("token", token);
      localStorage.setItem("username", decoded.username);

      setIsAuthenticated(true);
      setUserRole(decoded.role);
      setUsername(decoded.username);
      setUserId(decoded.sub);
    } catch (error) {
      console.error("Falha ao processar o token durante o login:", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setIsAuthenticated(false);
    setUserRole(null);
    setUsername(null);
    setUserId(null);
  };

  const updateUsername = (newUsername: string) => {
    localStorage.setItem("username", newUsername);
    setUsername(newUsername);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        userRole,
        username,
        userId,
        login,
        logout,
        updateUsername,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
