import Link from "next/link";
import { ArrowRight, BellDot, ChevronRight, ShieldCheck } from "lucide-react";
import { GanaCampLogo } from "@/components/brand/ganacamp-logo";
import { ModulesStrip } from "@/components/landing/modules-strip";
import { WhoWeAreCarousel } from "@/components/landing/who-we-are-carousel";
import { SiteHeader } from "@/components/layout/site-header";

export default function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_left_center,rgba(241,101,18,0.18),transparent_28%),radial-gradient(circle_at_right_top,rgba(241,101,18,0.12),transparent_20%)]" />
          <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
            <div className="relative overflow-hidden rounded-[2.4rem] border border-black/6 bg-[linear-gradient(160deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02)),url('https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center shadow-[0_30px_90px_rgba(17,17,17,0.16)] min-h-[24rem] lg:min-h-[40rem]">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,17,17,0.32),rgba(17,17,17,0.05))]" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(241,101,18,0.76))]" />
            </div>

            <div className="relative">
              <div className="rounded-[2.5rem] border border-white/40 bg-white/76 p-8 shadow-[0_30px_90px_rgba(17,17,17,0.08)] backdrop-blur-xl sm:p-12">
                <GanaCampLogo href="" />
                <div className="mt-10">
                  <span className="gc-kicker">Plataforma ganadera inteligente</span>
                  <h1 className="mt-5 font-display text-[4.25rem] leading-[0.92] uppercase tracking-[0.03em] text-[var(--gc-orange)] md:text-[5.6rem]">
                    GanaCamp
                  </h1>
                  <p className="mt-5 max-w-xl text-xl leading-9 text-[var(--gc-black)]/76">
                    Organiza finca, animales, vacunas, gestacion, GPS y finanzas en una
                    sola interfaz hecha para trabajar con criterio y presencia visual de marca.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/registro" className="gc-primary-button">
                    Comenzar ahora
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/login" className="gc-outline-button">
                    Iniciar sesion
                  </Link>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.6rem] border border-black/6 bg-[var(--gc-surface)] p-5">
                    <div className="flex items-center gap-3 text-[var(--gc-orange)]">
                      <ShieldCheck className="h-5 w-5" />
                      <span className="text-sm font-semibold uppercase tracking-[0.12em]">
                        Seguridad JWT
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[var(--gc-black)]/7 0">
                      Sesion persistente, redireccion por rol y conexion con el backend NestJS.
                    </p>
                  </div>
                  <div className="rounded-[1.6rem] border border-black/6 bg-[var(--gc-surface)] p-5">
                    <div className="flex items-center gap-3 text-[var(--gc-orange)]">
                      <BellDot className="h-5 w-5" />
                      <span className="text-sm font-semibold uppercase tracking-[0.12em]">
                        Base escalable
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[var(--gc-black)]/70">
                      Lista para continuar luego con dashboards, CRUDs, mapas y reportes PDF.
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -left-8 bottom-8 hidden h-28 w-28 rounded-full border border-[var(--gc-orange-soft)] bg-white/60 lg:block" />
              <div className="absolute -right-6 top-6 hidden h-20 w-20 rounded-full bg-[var(--gc-surface-strong)] lg:block" />
            </div>
          </div>
        </section>

        <WhoWeAreCarousel />
        <ModulesStrip />

        <section className="relative overflow-hidden border-t border-black/6 bg-white/78">
          <div className="absolute inset-x-0 top-0 h-16 bg-[linear-gradient(180deg,rgba(241,101,18,0.82),rgba(241,101,18,0.12))]" />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="gc-kicker">Contacto</span>
              <h2 className="mt-4 font-display text-4xl uppercase tracking-[0.04em] text-[var(--gc-black)]">
                Hablemos de tu operacion ganadera
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[var(--gc-black)]/70">
                Esta primera entrega deja lista la base visual y el acceso. Cuando me
                compartas los wireframes de login, registro y dashboards, seguimos con el
                resto del sistema sin rehacer la estructura.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Telefono", "300 000 0000"],
                ["Correo", "ganacampproject@gmail.com"],
                ["Siguiente paso", "Dashboards por rol"],
              ].map(([title, value]) => (
                <div
                  key={title}
                  className="rounded-[1.8rem] border border-black/6 bg-[var(--gc-surface)] p-6"
                >
                  <div className="flex items-center justify-between text-[var(--gc-orange)]">
                    <span className="text-sm font-semibold uppercase tracking-[0.14em]">
                      {title}
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                  <p className="mt-4 text-base font-medium text-[var(--gc-black)]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
