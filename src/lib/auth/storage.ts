import {
  AUTH_COOKIE_ROLE,
  AUTH_COOKIE_TOKEN,
  AUTH_STORAGE_KEY,
} from "@/lib/auth/constants";
import type { AuthResponse } from "@/lib/auth/types";

type StoredSession = AuthResponse;

export function getStoredSession(): StoredSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as StoredSession;
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

export function persistSession(session: StoredSession) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  setCookie(AUTH_COOKIE_TOKEN, session.access_token);
  setCookie(AUTH_COOKIE_ROLE, session.usuario.rol);
}

export function clearSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  clearCookie(AUTH_COOKIE_TOKEN);
  clearCookie(AUTH_COOKIE_ROLE);
}

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=604800; SameSite=Lax`;
}

function clearCookie(name: string) {
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}
