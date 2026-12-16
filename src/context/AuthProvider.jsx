import { useState, useCallback, useEffect } from 'react';
import { AuthContext } from './contexts';
import { authApi } from '../api/auth';
import { getAuthToken, setAuthToken, setUnauthorizedHandler } from '../api/client';

const USER_STORAGE_KEY = 'nirmaan_user';

function readStoredUser() {
  try {
    const raw = sessionStorage.getItem(USER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (getAuthToken() ? readStoredUser() : null));

  const applySession = useCallback((session) => {
    setAuthToken(session.access_token);
    sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify(session.user));
    setUser(session.user);
  }, []);

  const logout = useCallback(() => {
    setAuthToken('');
    sessionStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  useEffect(() => {
    if (!getAuthToken()) return;
    let cancelled = false;
    authApi
      .me()
      .then((profile) => {
        if (!cancelled) {
          sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify(profile));
          setUser(profile);
        }
      })
      .catch(() => {
        if (!cancelled) logout();
      });
    return () => {
      cancelled = true;
    };
  }, [logout]);

  const login = useCallback(
    async (username, password) => {
      const session = await authApi.login({ username, password });
      applySession(session);
    },
    [applySession]
  );

  const register = useCallback(
    async (username, password, fullName) => {
      const session = await authApi.register({
        username,
        password,
        full_name: fullName,
      });
      applySession(session);
    },
    [applySession]
  );

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(user && getAuthToken()),
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
