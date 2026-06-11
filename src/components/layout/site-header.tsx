"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { GanaCampLogo } from "@/components/brand/ganacamp-logo";
import { useAuth } from "@/contexts/auth-context";

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`relative px-1 py-2 text-sm font-bold uppercase tracking-[0.14em] transition ${
        active ? "text-[var(--gc-orange)]" : "text-[var(--gc-black)]/72 hover:text-[var(--gc-black)]"
      }`}
    >
      {label}
      <span
        className={`absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[var(--gc-orange)] transition ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />
    </Link>
  );
}

export function SiteHeader() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-black/6 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <GanaCampLogo />

        <div className="hidden items-center gap-8 lg:flex">
          <nav className="flex items-center gap-8">
            <NavLink href="/" label="Inicio" />
            <a
              href="#quienes-somos"
              className="px-1 py-2 text-sm font-bold uppercase tracking-[0.14em] text-[var(--gc-black)]/72 transition hover:text-[var(--gc-black)]"
            >
              Quienes somos
            </a>
            <a
              href="#modulos"
              className="px-1 py-2 text-sm font-bold uppercase tracking-[0.14em] text-[var(--gc-black)]/72 transition hover:text-[var(--gc-black)]"
            >
              Modulos
            </a>
          </nav>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="gc-outline-button">
                {user?.rol === "SUPER_ADMIN"
                  ? "Panel Admin"
                  : user?.rol === "DUENO"
                    ? "Panel Dueno"
                    : "Panel Trabajador"}
              </Link>
              <button type="button" onClick={logout} className="gc-primary-button">
                Cerrar sesion
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className="gc-outline-button">
                Iniciar sesion
              </Link>
              <Link href="/registro" className="gc-primary-button">
                Registrate
              </Link>
            </div>
          )}
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 text-[var(--gc-black)] lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
