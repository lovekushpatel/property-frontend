// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import { User, AuthState } from '@/types';
// import api from '@/lib/api';

// interface AuthContextType extends AuthState {
//   login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
//   register: (userData: any) => Promise<{ success: boolean; error?: string }>;
//   logout: () => void;
//   hasPermission: (permission: string) => boolean;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [authState, setAuthState] = useState<AuthState>({
//     user: null,
//     isAuthenticated: false,
//     isLoading: true,
//   });

//   useEffect(() => {
//     const storedUser = localStorage.getItem('aasmo_user');
//     if (storedUser) {
//       try {
//         const user = JSON.parse(storedUser);
//         setAuthState({
//           user,
//           isAuthenticated: true,
//           isLoading: false,
//         });
//       } catch {
//         localStorage.removeItem('aasmo_user');
//         setAuthState({ user: null, isAuthenticated: false, isLoading: false });
//       }
//     } else {
//       setAuthState({ user: null, isAuthenticated: false, isLoading: false });
//     }
//   }, []);

//   const login = async (email: string, password: string) => {
//     try {
//       const { data } = await api.post('/auth/login', { email, password });
      
//       // Role Check
//       if (data.role === 'user') {
//         return { success: false, error: 'Access denied. Use the mobile app.' };
//       }

//       localStorage.setItem('aasmo_user', JSON.stringify(data));
//       setAuthState({
//         user: data,
//         isAuthenticated: true,
//         isLoading: false,
//       });

//       return { success: true };
//     } catch (error: any) {
//       const message = error.response?.data?.message || 'Login failed';
//       return { success: false, error: message };
//     }
//   };

//   const register = async (userData: any) => {
//     try {
//       const { data } = await api.post('/auth/register', userData); // Usually only for SuperAdmin creating first user or special case
//       localStorage.setItem('aasmo_user', JSON.stringify(data));
//       setAuthState({
//         user: data,
//         isAuthenticated: true,
//         isLoading: false,
//       });
//       return { success: true };
//     } catch (error: any) {
//       const message = error.response?.data?.message || 'Registration failed';
//       return { success: false, error: message };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('aasmo_user');
//     setAuthState({
//       user: null,
//       isAuthenticated: false,
//       isLoading: false,
//     });
//   };

//   const hasPermission = (permission: string) => {
//     if (!authState.user) return false;
//     if (authState.user.role === 'superadmin') return true;
//     return authState.user.permissions?.includes(permission) || false;
//   };

//   return (
//     <AuthContext.Provider value={{ ...authState, login, register, logout, hasPermission }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// }


import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '@/types';
import api from '@/lib/api';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (userData: any) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  // 👇 New Function to update user state instantly
  updateUser: (userData: User) => void;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('aasmo_user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setAuthState({ user, isAuthenticated: true, isLoading: false });
      } catch {
        localStorage.removeItem('aasmo_user');
        setAuthState({ user: null, isAuthenticated: false, isLoading: false });
      }
    } else {
      setAuthState({ user: null, isAuthenticated: false, isLoading: false });
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data.role === 'user') return { success: false, error: 'Access denied.' };

      localStorage.setItem('aasmo_user', JSON.stringify(data));
      setAuthState({ user: data, isAuthenticated: true, isLoading: false });
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.response?.data?.message || 'Login failed' };
    }
  };

  const register = async (userData: any) => {
    try {
      const { data } = await api.post('/auth/register', userData);
      localStorage.setItem('aasmo_user', JSON.stringify(data));
      setAuthState({ user: data, isAuthenticated: true, isLoading: false });
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.response?.data?.message || 'Registration failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('aasmo_user');
    setAuthState({ user: null, isAuthenticated: false, isLoading: false });
  };

  // ✅ NEW FUNCTION: Real-time UI Update
  const updateUser = (userData: User) => {
    // 1. Update State (Header/Sidebar immediately change)
    setAuthState((prev) => ({ ...prev, user: userData }));
    
    // 2. Update Local Storage (To persist on refresh)
    const currentStorage = JSON.parse(localStorage.getItem('aasmo_user') || '{}');
    const newStorage = { ...currentStorage, ...userData };
    localStorage.setItem('aasmo_user', JSON.stringify(newStorage));
  };

  const hasPermission = (permission: string) => {
    if (!authState.user) return false;
    if (authState.user.role === 'superadmin') return true;
    return authState.user.permissions?.includes(permission) || false;
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, register, logout, updateUser, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}