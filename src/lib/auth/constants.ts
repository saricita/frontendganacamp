export const AUTH_STORAGE_KEY = "ganacamp.auth";
export const AUTH_COOKIE_TOKEN = "gc_token";
export const AUTH_COOKIE_ROLE = "gc_role";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
