import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

/**
 * Static credentials for authentication
 * Username: admin
 * Password: admin123
 */
const VALID_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

interface User {
  username: string;
  fullName: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  updateUserProfile: (fullName: string) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider Component
 * Manages authentication state using localStorage
 * - Persists user session across page refreshes
 * - Handles login/logout operations
 * - Provides authentication status to child components
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('auth_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('auth_user');
      }
    }
  }, []);

  /**
   * Login function
   * Validates credentials against hardcoded values
   * Stores user in localStorage on success
   */
  const login = (username: string, password: string): boolean => {
    if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
      const newUser: User = {
        username,
        fullName: 'Administrator' // Default full name
      };
      
      // Check if user has a saved profile
      const savedProfile = localStorage.getItem('user_profile');
      if (savedProfile) {
        try {
          const profile = JSON.parse(savedProfile);
          newUser.fullName = profile.fullName || newUser.fullName;
        } catch (error) {
          console.error('Failed to parse user profile:', error);
        }
      }
      
      setUser(newUser);
      localStorage.setItem('auth_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  /**
   * Logout function
   * Clears user state and removes from localStorage
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  /**
   * Update user profile
   * Updates full name and persists to localStorage
   */
  const updateUserProfile = (fullName: string) => {
    if (user) {
      const updatedUser = { ...user, fullName };
      setUser(updatedUser);
      localStorage.setItem('auth_user', JSON.stringify(updatedUser));
      localStorage.setItem('user_profile', JSON.stringify({ fullName }));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUserProfile,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Custom hook to use authentication context
 * Throws error if used outside AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
