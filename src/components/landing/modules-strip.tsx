import {
  BadgeDollarSign,
  Beef,
  Map,
  ShieldPlus,
  Stethoscope,
  Weight,
} from "lucide-react";

const modules = [
  {
    title: "Ganado",
    description: "Control del inventario, identificacion y estado de cada animal por finca.",
    icon: Beef,
  },
  {
    title: "Peso",
    description: "Seguimiento historico para evaluar rendimiento y cambios productivos.",
    icon: Weight,
  },
  {
    title: "Vacunas",
    description: "Registro sanitario y alertas para mantener los planes al dia.",
    icon: ShieldPlus,
  },
  {
    title: "Gestacion",
    description: "Apoyo al control reproductivo con fechas, estados y contexto del proceso.",
    icon: Stethoscope,
  },
  {
    title: "GPS",
    description: "Monitoreo de ubicacion e historial por vinculo activo del dispositivo.",
    icon: Map,
  },
  {
    title: "Finanzas",
    description: "Visualizacion de compras, ventas, gastos y rentabilidad por finca.",
    icon: BadgeDollarSign,
  },
];

export function ModulesStrip() {
  return (
    <section id="modulos" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="max-w-2xl">
        <span className="gc-kicker">Modulos principales</span>
        <h2 className="mt-4 font-display text-4xl uppercase tracking-[0.04em] text-[var(--gc-black)] md:text-5xl">
          Una plataforma pensada para operar el campo con criterio
        </h2>
        <p className="mt-5 max-w-xl text-base leading-8 text-[var(--gc-black)]/72">
          Esta primera version del frontend ya queda preparada para crecer hacia los
          dashboards por rol sin perder consistencia visual ni claridad operativa.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <article
              key={module.title}
              className="group rounded-[2rem] border border-black/6 bg-white/88 p-7 shadow-[0_18px_48px_rgba(17,17,17,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_64px_rgba(241,101,18,0.16)]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(160deg,rgba(241,101,18,0.18),rgba(241,101,18,0.06))] text-[var(--gc-orange)]">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-2xl uppercase tracking-[0.05em] text-[var(--gc-black)]">
                {module.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--gc-black)]/70">
                {module.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
