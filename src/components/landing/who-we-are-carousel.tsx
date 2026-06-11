"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  HeartPulse,
  MapPinned,
  UsersRound,
} from "lucide-react";

const slides = [
  {
    title: "Quienes somos",
    icon: UsersRound,
    text: "En GanaCamp reunimos control ganadero, seguimiento sanitario y lectura operativa en una sola experiencia. La idea es que el productor tome decisiones con informacion clara, sin depender de registros sueltos ni procesos manuales.",
  },
  {
    title: "Ganado y peso",
    icon: Compass,
    text: "Cada animal puede seguirse por identificacion, estado y evolucion de peso. Esto ayuda a detectar tendencias de rendimiento, organizar entradas y salidas, y sostener una trazabilidad mucho mas ordenada del hato.",
  },
  {
    title: "Vacunas y gestacion",
    icon: HeartPulse,
    text: "La plataforma concentra aplicaciones, proximas dosis y eventos de reproduccion para reducir olvidos y dar contexto sanitario real. Asi el manejo preventivo y reproductivo deja de depender de agendas dispersas.",
  },
  {
    title: "GPS y finanzas",
    icon: MapPinned,
    text: "La geolocalizacion y los movimientos financieros se leen juntos para entender productividad, riesgo y rentabilidad. Con eso el dueno o administrador puede ver mejor en que finca, animal o proceso conviene actuar primero.",
  },
];

export function WhoWeAreCarousel() {
  const [index, setIndex] = useState(0);
  const active = useMemo(() => slides[index], [index]);
  const ActiveIcon = active.icon;

  const move = (direction: "prev" | "next") => {
    setIndex((current) =>
      direction === "next"
        ? (current + 1) % slides.length
        : (current - 1 + slides.length) % slides.length,
    );
  };

  return (
    <section
      id="quienes-somos"
      className="relative mx-auto flex max-w-6xl items-center justify-center gap-4 px-4 py-16 sm:gap-8 sm:px-8 lg:py-24"
    >
      <button type="button" onClick={() => move("prev")} className="gc-arrow-button">
        <ChevronLeft className="h-6 w-6" />
      </button>

      <div className="relative grid place-items-center">
        <div className="absolute h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(241,101,18,0.24),rgba(241,101,18,0.08)_28%,rgba(255,255,255,0)_62%)] blur-2xl sm:h-[31rem] sm:w-[31rem]" />
        <div className="absolute h-[24rem] w-[24rem] animate-[pulse_6s_ease-in-out_infinite] rounded-full border border-[var(--gc-orange-soft)]/70 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.96)_0%,rgba(253,245,239,0.92)_62%,rgba(248,237,229,0.8)_100%)] shadow-[0_24px_80px_rgba(241,101,18,0.15)] sm:h-[28rem] sm:w-[28rem]" />
        <div className="relative flex min-h-[24rem] w-[24rem] flex-col items-center justify-center rounded-full border border-[var(--gc-orange-soft)] bg-white/92 px-10 text-center shadow-[0_14px_60px_rgba(24,24,24,0.12)] sm:min-h-[28rem] sm:w-[28rem] sm:px-16">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(241,101,18,0.16),rgba(255,255,255,0)_55%)] opacity-75" />
          <div
            key={active.title}
            className="relative flex animate-[fadeIn_450ms_ease] flex-col items-center"
          >
            <div className="mb-5 rounded-full border border-[var(--gc-orange-soft)] bg-[var(--gc-surface)] p-4 text-[var(--gc-orange)] shadow-[0_10px_30px_rgba(241,101,18,0.12)]">
              <ActiveIcon className="h-8 w-8" />
            </div>
            <h2 className="font-display text-3xl uppercase tracking-[0.06em] text-[var(--gc-orange)] sm:text-4xl">
              {active.title}
            </h2>
            <div className="my-5 h-0.5 w-20 rounded-full bg-[linear-gradient(90deg,transparent,var(--gc-orange),transparent)]" />
            <p className="max-w-md text-sm leading-8 text-[var(--gc-black)]/78 sm:text-base">
              {active.text}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Ir al slide ${slideIndex + 1}`}
              onClick={() => setIndex(slideIndex)}
              className={`h-3 w-3 rounded-full transition ${
                slideIndex === index
                  ? "bg-[var(--gc-orange)] shadow-[0_0_0_5px_rgba(241,101,18,0.16)]"
                  : "bg-black/12 hover:bg-black/22"
              }`}
            />
          ))}
        </div>
      </div>

      <button type="button" onClick={() => move("next")} className="gc-arrow-button">
        <ChevronRight className="h-6 w-6" />
      </button>
    </section>
  );
}
