"use client";

import { Bell, FileDown, MapPinned, Shield, Tractor, Users } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";

const roleMap = {
  SUPER_ADMIN: {
    title: "Centro de control",
    subtitle: "Vision administrativa del ecosistema GanaCamp.",
    cards: [
      { title: "Auditoria", description: "Revision de actividad y trazabilidad del sistema.", icon: Shield },
      { title: "Gestion de usuarios", description: "Administracion de cuentas y roles.", icon: Users },
    ],
  },
  DUENO: {
    title: "Gestion integral de la operacion",
    subtitle: "Tu dashboard concentrara fincas, animales, GPS, pagos y reportes.",
    cards: [
      { title: "Fincas y animales", description: "CRUD operativo del hato y sus fincas.", icon: Tractor },
      { title: "Invitaciones y reportes", description: "Vincular trabajadores y descargar PDF.", icon: FileDown },
      { title: "GPS y pagos", description: "Mapa, simulacion de pagos y georreferenciacion.", icon: MapPinned },
    ],
  },
  TRABAJADOR: {
    title: "Operacion de campo",
    subtitle: "Registro rapido de animales, vacunas, GPS y reportes por finca vinculada.",
    cards: [
      { title: "Registro de animales", description: "Carga de novedades y control de campo.", icon: Tractor },
      { title: "Vacunas y GPS", description: "Apoyo al seguimiento sanitario y geolocalizado.", icon: MapPinned },
      { title: "Reportes por finca", description: "Consulta de PDF en fincas autorizadas.", icon: FileDown },
    ],
  },
} as const;

export function DashboardShell() {
  const { user, isLoading, logout } = useAuth();

  if (isLoading || !user) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-sm uppercase tracking-[0.18em] text-[var(--gc-black)]/45">
        Cargando sesion...
      </div>
    );
  }

  const config = roleMap[user.rol];

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_18px_48px_rgba(17,17,17,0.06)]">
          <span className="gc-kicker">Dashboard inicial</span>
          <h1 className="mt-4 font-display text-4xl uppercase leading-none tracking-[0.04em] text-[var(--gc-black)]">
            {config.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--gc-black)]/7 0">
            {config.subtitle}
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {config.cards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.title}
                  className="rounded-[1.6rem] border border-black/8 bg-[var(--gc-surface)] p-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--gc-orange)] shadow-[0_8px_24px_rgba(241,101,18,0.12)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl uppercase tracking-[0.04em] text-[var(--gc-black)]">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-[var(--gc-black)]/68">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-black/6 bg-[linear-gradient(170deg,#111_0%,#1a1a1a_56%,#f16512_180%)] p-8 text-white shadow-[0_20px_48px_rgba(17,17,17,0.16)]">
            <span className="gc-kicker !text-white/64">Sesion activa</span>
            <h2 className="mt-4 font-display text-3xl uppercase tracking-[0.04em]">
              {user.nombre} {user.apellido}
            </h2>
            <p className="mt-3 text-sm uppercase tracking-[0.16em] text-[var(--gc-cream)]">
              {user.rol.replace("_", " ")}
            </p>
            <p className="mt-5 text-sm leading-7 text-white/76">{user.correo}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="gc-outline-button !border-white/18 !text-white hover:!bg-white/8">
                Ver landing
              </Link>
              <button type="button" onClick={logout} className="gc-primary-button">
                Cerrar sesion
              </button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_18px_48px_rgba(17,17,17,0.06)]">
            <div className="flex items-center gap-3 text-[var(--gc-orange)]">
              <Bell className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-[0.16em]">
                Proximo bloque
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[var(--gc-black)]/72">
              La base ya queda lista para conectar las pantallas de login, registro,
              dashboards por rol, CRUDs y mapas Leaflet sobre el mismo sistema de sesion.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
