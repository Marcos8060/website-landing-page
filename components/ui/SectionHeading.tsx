type Props = {
  kicker: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function Kicker({ children, className = "" }: { children: string; className?: string }) {
  return <span className={`font-label text-label-md uppercase tracking-widest text-gold-text ${className}`}>{children}</span>;
}

export function SectionHeading({ kicker, title, subtitle, className = "" }: Props) {
  return (
    <div className={`mx-auto flex max-w-2xl flex-col items-center gap-3 text-center ${className}`}>
      <Kicker>{kicker}</Kicker>
      <h2 className="font-display text-display-lg-mobile text-balance text-on-surface md:text-display-lg">{title}</h2>
      {subtitle && <p className="font-body text-body-md text-pretty text-on-surface-variant">{subtitle}</p>}
    </div>
  );
}
