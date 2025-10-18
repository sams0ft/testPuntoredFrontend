import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { apiService } from '../services/api.service';
import type { Transaction } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  username: string | null;
  login: (username: string, password: string, commerce: number) => Promise<void>;
  logout: () => void;
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token');
  });
  
  const [username, setUsername] = useState<string | null>(() => {
    return localStorage.getItem('username');
  });
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const isAuthenticated = !!token;

  useEffect(() => {
    if (token) {
      apiService.setToken(token);
    }
  }, [token]);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const login = async (username: string, password: string, commerce: number) => {
    const response = await apiService.login({ username, password, commerce });
    
    if (response.state && response.data.token) {
      const newToken = response.data.token;
      setToken(newToken);
      setUsername(username);
      localStorage.setItem('token', newToken);
      localStorage.setItem('username', username);
      apiService.setToken(newToken);
    } else {
      throw new Error(response.message || 'Error en la autenticación');
    }
  };

  const logout = () => {
    setToken(null);
    setUsername(null);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    apiService.clearToken();
  };

  const addTransaction = (transaction: Transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        token,
        username,
        login,
        logout,
        transactions,
        addTransaction,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
}
