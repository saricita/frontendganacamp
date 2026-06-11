import axios from "axios";
import { API_URL } from "@/lib/auth/constants";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const raw = window.localStorage.getItem("ganacamp.auth");
    if (raw) {
      try {
        const session = JSON.parse(raw) as { access_token?: string };
        if (session.access_token) {
          config.headers.Authorization = `Bearer ${session.access_token}`;
        }
      } catch {
        window.localStorage.removeItem("ganacamp.auth");
      }
    }
  }

  return config;
});
