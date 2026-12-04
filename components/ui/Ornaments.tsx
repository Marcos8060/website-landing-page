// Thin gold Luo-inspired geometric ornaments, from the Stitch design.

type SvgProps = { className?: string };

export function DiamondDivider({ className = "" }: SvgProps) {
  return (
    <svg className={`h-6 w-40 text-secondary ${className}`} viewBox="0 0 160 24" fill="none" aria-hidden="true">
      <line x1="0" y1="12" x2="58" y2="12" stroke="currentColor" strokeWidth="0.9" />
      <polygon points="80,3 89,12 80,21 71,12" stroke="currentColor" strokeWidth="1" />
      <polygon points="80,7 85,12 80,17 75,12" stroke="currentColor" strokeWidth="0.75" />
      <line x1="102" y1="12" x2="160" y2="12" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

/** Hero corner bracket. Mirror with `flip` for the right-hand corner. */
export function HeroCorner({ className = "", flip = false }: SvgProps & { flip?: boolean }) {
  return (
    <svg
      className={`pointer-events-none h-14 w-14 text-secondary opacity-70 ${flip ? "-scale-x-100" : ""} ${className}`}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 48V2H48" stroke="currentColor" strokeWidth="1" />
      <path d="M10 36V10H36" stroke="currentColor" strokeWidth="0.75" />
      <path d="M2 2L18 18" stroke="currentColor" strokeWidth="0.75" />
      <polygon points="18,14 22,18 18,22 14,18" stroke="currentColor" strokeWidth="0.75" />
    </svg>
  );
}

/** Small corner bracket for the wine band. Rotate 180° with `flip` for bottom-right. */
export function BandCorner({ className = "", flip = false }: SvgProps & { flip?: boolean }) {
  return (
    <svg
      className={`pointer-events-none h-12 w-12 text-secondary/50 ${flip ? "rotate-180" : ""} ${className}`}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 36V2H36" stroke="currentColor" strokeWidth="1" />
      <polygon points="14,10 18,14 14,18 10,14" stroke="currentColor" strokeWidth="0.75" />
    </svg>
  );
}

export function MonogramDiamond({ className = "" }: SvgProps) {
  return (
    <svg className={`absolute inset-0 h-full w-full text-secondary ${className}`} viewBox="0 0 112 112" fill="none" aria-hidden="true">
      <polygon points="56,4 108,56 56,108 4,56" stroke="currentColor" strokeWidth="1" />
      <polygon points="56,14 98,56 56,98 14,56" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="56" cy="4" r="2" fill="currentColor" />
      <circle cx="108" cy="56" r="2" fill="currentColor" />
      <circle cx="56" cy="108" r="2" fill="currentColor" />
      <circle cx="4" cy="56" r="2" fill="currentColor" />
    </svg>
  );
}

export function ArrowDownIcon({ className = "" }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 4v16M6 14l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PinIcon({ className = "" }: SvgProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}
