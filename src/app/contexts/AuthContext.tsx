import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User } from '../types';
import { currentUser, adminUser } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: 'admin' | 'user') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for stored auth
    const storedUser = localStorage.getItem('eduwebinar_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email === 'admin@eduwebinar.com' && password === 'admin123') {
      const userData = adminUser;
      setUser(userData);
      localStorage.setItem('eduwebinar_user', JSON.stringify(userData));
      return true;
    } else if (email === 'user@eduwebinar.com' && password === 'user123') {
      const userData = currentUser;
      setUser(userData);
      localStorage.setItem('eduwebinar_user', JSON.stringify(userData));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('eduwebinar_user');
  };

  const switchRole = (role: 'admin' | 'user') => {
    const newUser = role === 'admin' ? adminUser : currentUser;
    setUser(newUser);
    localStorage.setItem('eduwebinar_user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      logout,
      switchRole 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
