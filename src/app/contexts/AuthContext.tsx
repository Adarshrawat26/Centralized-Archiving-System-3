import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "analyst" | "viewer";
  organization: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, { password: string; user: User }> = {
  "admin@mbrl.ae": {
    password: "admin123",
    user: {
      id: "1",
      name: "Ahmed Al-Mansouri",
      email: "admin@mbrl.ae",
      role: "admin",
      organization: "Mohammed Bin Rashid Library",
    },
  },
  "manager@mbrl.ae": {
    password: "manager123",
    user: {
      id: "2",
      name: "Sarah Al-Hashimi",
      email: "manager@mbrl.ae",
      role: "manager",
      organization: "Dubai Municipality",
    },
  },
  "analyst@mbrl.ae": {
    password: "analyst123",
    user: {
      id: "3",
      name: "Mohammed Hassan",
      email: "analyst@mbrl.ae",
      role: "analyst",
      organization: "MBRL - Archives Division",
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("mbrl_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Accept any Gmail address with any password
    if (email.toLowerCase().endsWith('@gmail.com') && password.length > 0) {
      // Extract name from email (part before @)
      const emailName = email.split('@')[0];
      const formattedName = emailName
        .split('.')
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
      
      const newUser: User = {
        id: Date.now().toString(),
        name: formattedName,
        email: email,
        role: "admin",
        organization: "Mohammed Bin Rashid Library",
      };
      
      setUser(newUser);
      localStorage.setItem("mbrl_user", JSON.stringify(newUser));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("mbrl_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}