"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; mins: number; secs: number };

function partsUntil(target: number): Parts {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    mins: Math.floor(diff / 60_000) % 60,
    secs: Math.floor(diff / 1000) % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");
const UNITS = [
  ["days", "Days"],
  ["hours", "Hours"],
  ["mins", "Mins"],
  ["secs", "Secs"],
] as const;

/** Live countdown to the ceremony. The ISO date carries the +03:00 (Africa/Nairobi) offset. */
export function Countdown({ dateISO, label }: { dateISO: string; label: string }) {
  const target = new Date(dateISO).getTime();
  // null until mounted, so server HTML and first client render match.
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const tick = () => setParts(partsUntil(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return (
    <div
      role="timer"
      aria-label={label}
      className="mt-4 grid w-full max-w-lg grid-cols-4 gap-4 border-t border-secondary/45 pt-6 sm:gap-8"
    >
      {UNITS.map(([key, unit]) => (
        <div key={key} className="flex flex-col items-center gap-1">
          <span
            // lining-nums: Cormorant's default old-style "1" reads like a capital "I".
            className="font-display text-headline-lg-mobile tabular-nums lining-nums text-on-primary md:text-headline-lg"
            // Seconds change every tick; keep screen readers from announcing them.
            aria-hidden={key === "secs" ? true : undefined}
          >
            {parts ? pad(parts[key]) : "--"}
          </span>
          <span className="font-label text-label-sm uppercase tracking-widest text-on-primary">{unit}</span>
        </div>
      ))}
    </div>
  );
}
