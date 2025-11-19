import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => boolean;
  logout: () => void;
  userEmail: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    const email = localStorage.getItem("userEmail");
    if (auth === "true" && email) {
      setIsAuthenticated(true);
      setUserEmail(email);
    }
  }, []);

  const register = (email: string, password: string): boolean => {
    // Simula registro
    const users = JSON.parse(localStorage.getItem("users") || "{}");
    
    if (users[email]) {
      return false; // Usuário já existe
    }
    
    users[email] = password;
    localStorage.setItem("users", JSON.stringify(users));
    return true;
  };

  const login = (email: string, password: string): boolean => {
    // Simula login
    const users = JSON.parse(localStorage.getItem("users") || "{}");
    
    if (users[email] === password) {
      setIsAuthenticated(true);
      setUserEmail(email);
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userEmail", email);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserEmail(null);
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, register, logout, userEmail }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
