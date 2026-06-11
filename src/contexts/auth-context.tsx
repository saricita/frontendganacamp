"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { API_URL } from "@/lib/auth/constants";
import { clearSession, getStoredSession, persistSession } from "@/lib/auth/storage";
import type {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "@/lib/auth/types";
import { api } from "@/lib/api/client";

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  loginWithGoogle: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const applySession = useCallback((session: AuthResponse | null) => {
    if (!session) {
      setUser(null);
      setToken(null);
      delete api.defaults.headers.common.Authorization;
      return;
    }

    setUser(session.usuario);
    setToken(session.access_token);
    api.defaults.headers.common.Authorization = `Bearer ${session.access_token}`;
  }, []);

  useEffect(() => {
    const session = getStoredSession();
    applySession(session);
    setIsLoading(false);
  }, [applySession]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const isAuthRoute = pathname.startsWith("/login") || pathname.startsWith("/registro");
    const isDashboardRoute = pathname.startsWith("/dashboard");

    if (!user && isDashboardRoute) {
      router.replace("/login");
      return;
    }

    if (user && isAuthRoute) {
      router.replace("/dashboard");
    }
  }, [isLoading, pathname, router, user]);

  const login = useCallback(
    async (payload: LoginPayload) => {
      const { data } = await api.post<AuthResponse>("/auth/login", payload);
      persistSession(data);
      applySession(data);
      router.replace("/dashboard");
    },
    [applySession, router],
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      await api.post("/auth/register", {
        nombre: payload.nombre,
        apellido: payload.apellido,
        correo: payload.correo,
        password_hash: payload.password,
        rol: payload.rol,
        acepto_politicas: payload.acepto_politicas,
      });

      await login({
        correo: payload.correo,
        password: payload.password,
      });
    },
    [login],
  );

  const logout = useCallback(() => {
    clearSession();
    applySession(null);
    router.replace("/");
  }, [applySession, router]);

  const loginWithGoogle = useCallback(() => {
    window.location.href = `${API_URL}/auth/google`;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      logout,
      loginWithGoogle,
    }),
    [isLoading, login, loginWithGoogle, logout, token, user, register],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }

  return context;
}
