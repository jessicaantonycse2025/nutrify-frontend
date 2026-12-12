import { useCallback, useEffect, useMemo, useState } from 'react';
import { loginUser, registerUser } from '../services/authService';
import { AuthContext } from './authContextValue';

const TOKEN_KEY = 'nutrify_token';
const USER_KEY = 'nutrify_user';

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => readStoredUser());

  const persistSession = useCallback((nextToken, nextUser) => {
    if (nextToken) {
      localStorage.setItem(TOKEN_KEY, nextToken);
      setToken(nextToken);
    }
    if (nextUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
      setUser(nextUser);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };
    window.addEventListener('nutrify:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('nutrify:unauthorized', handleUnauthorized);
  }, [logout]);

  const login = useCallback(
    async ({ email, password }) => {
      const result = await loginUser({ email, password });
      if (!result.token) {
        throw new Error('Authentication response did not contain a valid Token.');
      }
      persistSession(result.token, result.user);
      return result;
    },
    [persistSession]
  );

  const loginAsAdmin = useCallback(
    async ({ email, password }) => {
      const result = await loginUser({ email, password });
      if (!result.token) {
        throw new Error('Authentication response did not contain a valid Token.');
      }
      const role = String(result.user?.role || '').toLowerCase();
      if (role !== 'admin') {
        throw new Error(
          'Access denied: This account does not have administrator privileges.'
        );
      }
      persistSession(result.token, result.user);
      return result;
    },
    [persistSession]
  );

  const register = useCallback(async (formData) => {
    return registerUser(formData);
  }, []);

  const isAdmin = useMemo(
    () => String(user?.role || '').toLowerCase() === 'admin',
    [user]
  );

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      isAdmin,
      login,
      loginAsAdmin,
      register,
      logout,
    }),
    [token, user, isAdmin, login, loginAsAdmin, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
