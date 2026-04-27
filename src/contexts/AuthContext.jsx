import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { authService } from '../services/authService.js';

const AuthContext = createContext(null);

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':  return { user: action.payload, isAuthenticated: true };
    case 'LOGOUT': return { user: null, isAuthenticated: false };
    default: return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, { user: null, isAuthenticated: false });

  useEffect(() => {
    const stored = authService.getStoredAuth();
    if (stored) dispatch({ type: 'LOGIN', payload: stored.user });
  }, []);

  const login = useCallback(async (email, password) => {
    const result = await authService.login(email, password);
    authService.storeAuth(result);
    dispatch({ type: 'LOGIN', payload: result.user });
    return result.user;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    dispatch({ type: 'LOGOUT' });
  }, []);

  return <AuthContext.Provider value={{ ...state, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }