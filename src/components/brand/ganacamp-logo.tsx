import Link from "next/link";

type Props = {
  compact?: boolean;
  href?: string;
};

export function GanaCampLogo({ compact = false, href = "/" }: Props) {
  const content = (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--gc-orange-soft)] bg-white/85 shadow-[0_10px_40px_rgba(241,101,18,0.16)]">
        <svg
          viewBox="0 0 64 64"
          aria-hidden="true"
          className="h-8 w-8 text-[var(--gc-orange)]"
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 20c0-4 3-7 7-7h6l5 4h10c5 0 9 4 9 9v13c0 3-2 5-5 5h-3v6M21 44v6m0-14h18m-23 0H9m18-19-3-6m13 6 3-6M18 26c-3 2-5 5-5 9v9m30-18c3 2 5 5 5 9"
          />
          <circle cx="24" cy="26" r="1.5" fill="currentColor" />
        </svg>
      </div>

      <div className="leading-none">
        <div
          className={`font-display uppercase tracking-[0.08em] text-[var(--gc-black)] ${
            compact ? "text-2xl" : "text-3xl"
          }`}
        >
          GANA<span className="text-[var(--gc-orange)]">CAMP</span>
        </div>
        <div className="mt-1 text-xs font-semibold tracking-[0.18em] text-[var(--gc-orange)] uppercase">
          La tecnologia al servicio del campo
        </div>
      </div>
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
