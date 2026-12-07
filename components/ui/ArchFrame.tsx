import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Arch (rounded top) or soft rectangle frame. */
  shape?: "arch" | "rect";
  /** Aspect ratio of the image window, e.g. "3/4". */
  aspect?: string;
  className?: string;
  /** Padding between the gold hairline and the photo. */
  pad?: "sm" | "md" | "lg";
  tone?: "surface" | "low" | "wine";
};

const pads = { sm: "p-1.5", md: "p-2", lg: "p-2.5" };

/** The design's signature framed photo: gold hairline border, inset photo. */
export function ArchFrame({ children, shape = "arch", aspect = "3/4", className = "", pad = "md", tone = "surface" }: Props) {
  const outer = shape === "arch" ? "rounded-t-full" : "rounded-md";
  const inner = shape === "arch" ? "rounded-t-full" : "rounded-sm";
  const bg = { surface: "bg-surface", low: "bg-surface-container-low", wine: "bg-primary" }[tone];
  const border = tone === "wine" ? "border-secondary/50" : "border-outline-variant/40";
  return (
    <div className={`overflow-hidden border ${border} ${outer} ${bg} ${pads[pad]} ${className}`}>
      <div className={`relative w-full overflow-hidden ${inner}`} style={{ aspectRatio: aspect }}>
        {children}
      </div>
    </div>
  );
}
