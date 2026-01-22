import React, { createContext, useState, useContext, useCallback } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      // Mock API call - Replace with actual API endpoint
      const response = await mockLogin(username, password);

      if (response.success) {
        setToken(response.token);
        setUser(response.user);
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.user));
        return { success: true, data: response };
      } else {
        throw new Error(response.message || "Login failed");
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }, []);

  const isAuthenticated = !!token && !!user;

  const value = {
    user,
    token,
    loading,
    error,
    login,
    logout,
    isAuthenticated,
    userRole: user?.role || null,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

// Mock login function - Replace with actual API call
const mockLogin = async (username, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Valid credentials for different roles
      const users = {
        23031701038: {
          password: "23031701038@221",
          id: "MANAGER001",
          fullName: "Parmar Prince Dilipbhai Kitchen",
          email: "manager@restaurant.com",
          role: "Manager",
        },
        waiter001: {
          password: "waiter123",
          id: "WAITER001",
          fullName: "John Waiter",
          email: "waiter@restaurant.com",
          role: "Waiter",
        },
        chef001: {
          password: "chef123",
          id: "CHEF001",
          fullName: "Chef Gordon",
          email: "chef@restaurant.com",
          role: "Chef",
        },
        cashier001: {
          password: "cashier123",
          id: "CASHIER001",
          fullName: "Sarah Cashier",
          email: "cashier@restaurant.com",
          role: "Cashier",
        },
      };

      const user = users[username];
      if (user && user.password === password) {
        const token = generateMockJWT({
          username,
          userId: user.id,
          role: user.role,
          exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
        });

        resolve({
          success: true,
          token,
          user: {
            id: user.id,
            username,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
          },
        });
      } else {
        reject(new Error("Invalid username or password"));
      }
    }, 1000);
  });
};

// Generate mock JWT token
const generateMockJWT = (payload) => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = btoa(JSON.stringify(payload));
  const signature = btoa("mock-signature");
  return `${header}.${body}.${signature}`;
};

// Decode JWT token
export const decodeJWT = (token) => {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const decoded = JSON.parse(atob(parts[1]));
    return decoded;
  } catch (error) {
    return null;
  }
};

// Check if token is expired
export const isTokenExpired = (token) => {
  const decoded = decodeJWT(token);
  if (!decoded || !decoded.exp) return true;
  return decoded.exp < Date.now();
};
