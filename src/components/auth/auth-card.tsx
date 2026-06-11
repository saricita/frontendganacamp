"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import type { RegisterPayload } from "@/lib/auth/types";

type Mode = "login" | "register";

export function AuthCard({ mode }: { mode: Mode }) {
  const { login, register, loginWithGoogle } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLogin = mode === "login";

  async function handleSubmit(formData: FormData) {
    setError(null);
    setIsSubmitting(true);

    try {
      if (isLogin) {
        await login({
          correo: String(formData.get("correo") ?? ""),
          password: String(formData.get("password") ?? ""),
        });
      } else {
        await register({
          nombre: String(formData.get("nombre") ?? ""),
          apellido: String(formData.get("apellido") ?? ""),
          correo: String(formData.get("correo") ?? ""),
          password: String(formData.get("password") ?? ""),
          rol: String(formData.get("rol") ?? "DUENO") as RegisterPayload["rol"],
          acepto_politicas: formData.get("acepto_politicas") === "on",
        });
      }
    } catch (err: unknown) {
      const message =
        err &&
        typeof err === "object" &&
        "response" in err &&
        err.response &&
        typeof err.response === "object" &&
        "data" in err.response &&
        err.response.data &&
        typeof err.response.data === "object" &&
        "message" in err.response.data
          ? String(err.response.data.message)
          : "No se pudo completar la autenticacion.";

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-black/8 bg-white shadow-[0_28px_80px_rgba(17,17,17,0.1)] lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative hidden bg-[linear-gradient(155deg,#121212_0%,#1a1a1a_38%,#f16512_180%)] p-10 text-white lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(241,101,18,0.28),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
        <div className="relative flex h-full flex-col justify-between">
          <div>
            <span className="gc-kicker !text-white/66">GanaCamp Access</span>
            <h2 className="mt-5 font-display text-5xl uppercase leading-none tracking-[0.04em]">
              {isLogin ? "Entra con control real" : "Crea tu espacio de trabajo"}
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/74">
              Tu sesion quedara conectada con el backend NestJS por JWT para empezar a
              construir despues los dashboards de super admin, dueno y trabajador.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/6 p-6 backdrop-blur-md">
            <div className="flex items-center gap-3 text-[var(--gc-cream)]">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-[0.14em]">
                Backend conectado
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-white/76">
              API objetivo: <span className="font-semibold">http://localhost:3000</span>
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 sm:p-10 lg:p-12">
        <div className="mx-auto max-w-md">
          <span className="gc-kicker">{isLogin ? "Iniciar sesion" : "Registro"}</span>
          <h1 className="mt-4 font-display text-4xl uppercase tracking-[0.04em] text-[var(--gc-black)]">
            {isLogin ? "Bienvenida de nuevo" : "Activa tu cuenta"}
          </h1>
          <p className="mt-4 text-sm leading-7 text-[var(--gc-black)]/68">
            {isLogin
              ? "Ingresa con tu correo y password para acceder al dashboard que corresponda por rol."
              : "Empieza con una cuenta de dueno o trabajador. El flujo de super admin queda reservado para administracion."}
          </p>

          <form
            onSubmit={async (event) => {
              event.preventDefault();
              await handleSubmit(new FormData(event.currentTarget));
            }}
            className="mt-8 space-y-5"
          >
            {!isLogin ? (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nombre" name="nombre" placeholder="Sari" />
                <Field label="Apellido" name="apellido" placeholder="Campuzano" />
              </div>
            ) : null}

            {!isLogin ? (
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-semibold text-[var(--gc-black)]">
                  <span>Rol</span>
                  <select
                    name="rol"
                    defaultValue="DUENO"
                    className="gc-input appearance-none"
                  >
                    <option value="DUENO">Dueno</option>
                    <option value="TRABAJADOR">Trabajador</option>
                  </select>
                </label>
                <div className="hidden sm:block" />
              </div>
            ) : null}

            <Field
              label="Correo"
              name="correo"
              type="email"
              placeholder="correo@ganacamp.com"
            />
            <Field
              label="Password"
              name="password"
              type="password"
              placeholder="Minimo 6 caracteres"
            />

            {!isLogin ? (
              <label className="flex items-start gap-3 rounded-2xl border border-black/8 bg-[var(--gc-surface)] px-4 py-3 text-sm leading-6 text-[var(--gc-black)]/74">
                <input
                  type="checkbox"
                  name="acepto_politicas"
                  required
                  className="mt-1 h-4 w-4 rounded border-black/20 accent-[var(--gc-orange)]"
                />
                Acepto las politicas y entiendo que este primer flujo queda conectado al
                backend real.
              </label>
            ) : null}

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <button type="submit" disabled={isSubmitting} className="gc-primary-button w-full justify-center">
              {isSubmitting
                ? "Procesando..."
                : isLogin
                  ? "Entrar al sistema"
                  : "Crear cuenta y entrar"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={loginWithGoogle}
            className="gc-outline-button mt-4 w-full justify-center"
          >
            Continuar con Google
          </button>
          <p className="mt-3 text-xs leading-6 text-[var(--gc-black)]/52">
            El boton queda enlazado al inicio de OAuth del backend. Para un retorno visual
            completo al frontend en Google, luego conectamos el callback final desde NestJS.
          </p>

          <div className="mt-6 text-sm text-[var(--gc-black)]/62">
            {isLogin ? "No tienes cuenta?" : "Ya tienes cuenta?"}{" "}
            <Link
              href={isLogin ? "/registro" : "/login"}
              className="font-semibold text-[var(--gc-orange)]"
            >
              {isLogin ? "Registrate aqui" : "Inicia sesion aqui"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="space-y-2 text-sm font-semibold text-[var(--gc-black)]">
      <span>{label}</span>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="gc-input"
      />
    </label>
  );
}
