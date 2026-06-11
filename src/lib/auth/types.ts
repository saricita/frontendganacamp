export type UserRole = "SUPER_ADMIN" | "DUENO" | "TRABAJADOR";

export type AuthUser = {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol: UserRole;
  limite_animales?: number;
  animales_usados?: number;
  plan?: string;
};

export type LoginPayload = {
  correo: string;
  password: string;
};

export type RegisterPayload = {
  nombre: string;
  apellido: string;
  correo: string;
  password: string;
  rol: Exclude<UserRole, "SUPER_ADMIN">;
  acepto_politicas: boolean;
};

export type AuthResponse = {
  access_token: string;
  usuario: AuthUser;
};
