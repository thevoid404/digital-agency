/**
 * ServiceIcons — lightweight inline SVG icons for service cards.
 * Each icon is 24×24, stroke-based, with currentColor.
 * Add more icons as needed by Phase 3+.
 */

interface IconProps {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

const base = (size: number, children: React.ReactNode) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export function GlobeIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>)}
    </span>
  );
}

export function LayersIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>)}
    </span>
  );
}

export function BotIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v4" />
        <line x1="8" y1="16" x2="8" y2="16" strokeWidth="3" />
        <line x1="16" y1="16" x2="16" y2="16" strokeWidth="3" />
      </>)}
    </span>
  );
}

export function ZapIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />)}
    </span>
  );
}

export function SettingsIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </>)}
    </span>
  );
}

export function SmartphoneIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
      </>)}
    </span>
  );
}

export function Code2Icon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </>)}
    </span>
  );
}

export function PaletteIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </>)}
    </span>
  );
}

export function PlugIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M12 22v-5" />
        <path d="M9 8V2" />
        <path d="M15 8V2" />
        <rect x="6" y="8" width="12" height="9" rx="2" />
      </>)}
    </span>
  );
}

export function LightbulbIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </>)}
    </span>
  );
}

// ── Phase 2 metric & industry icons ────────────────────────────────────────

export function ShieldIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </>)}
    </span>
  );
}

export function TrendingUpIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </>)}
    </span>
  );
}

export function RocketIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m3.29 15 1.27-1.5M15 3l1.5 1.27m-11 11 5.44-5.44m4.26-4.26L20.5 3.5l-7 7" />
        <path d="M6.5 17.5s1.5-1 3.5-1 3.5 1 3.5 1M12 6.5s-1 1.5-1 3.5 1 3.5 1 3.5" />
      </>)}
    </span>
  );
}

export function StarIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />)}
    </span>
  );
}

export function CalendarIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </>)}
    </span>
  );
}

export function BanknoteIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <path d="M6 12h.01M18 12h.01" />
      </>)}
    </span>
  );
}

export function HeartPulseIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.22 12H9.5l1.5-3 2 4.5 1.5-3.5H20" />
      </>)}
    </span>
  );
}

export function CloudIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />)}
    </span>
  );
}

export function ShoppingCartIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </>)}
    </span>
  );
}

export function BrainCircuitIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M9 13a4.5 4.5 0 0 0 3-4" />
        <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
        <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
        <path d="M6 18a4 4 0 0 1-1.967-.516" />
        <path d="M12 13h4" />
        <path d="M12 18h6a2 2 0 0 1 2 2v1" />
        <path d="M12 8h8" />
        <path d="M16 8V5a2 2 0 0 1 2-2" />
        <circle cx="16" cy="13" r=".5" fill="currentColor" />
        <circle cx="18" cy="3" r=".5" fill="currentColor" />
        <circle cx="20" cy="21" r=".5" fill="currentColor" />
        <circle cx="20" cy="8" r=".5" fill="currentColor" />
      </>)}
    </span>
  );
}

export function TruckIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11v12H5z" />
        <path d="M14 17h-1V5M16 8h4l3 5v4h-7V8z" />
        <circle cx="7.5" cy="17.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
      </>)}
    </span>
  );
}

export function GaugeIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </>)}
    </span>
  );
}

export function ArrowUpRightIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
      </>)}
    </span>
  );
}

export function SparklesIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" />
        <path d="M19 17v4" />
        <path d="M3 5h4" />
        <path d="M17 19h4" />
      </>)}
    </span>
  );
}

export function LockIcon({ size = 24, className, style }: IconProps) {
  return (
    <span className={className} style={style}>
      {base(size, <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>)}
    </span>
  );
}

/** Render an icon by string key (matches SERVICES[].icon) */
export function ServiceIcon({
  name,
  size = 24,
  className,
  style,
}: {
  name: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const map: Record<string, React.FC<IconProps>> = {
    Globe: GlobeIcon,
    Layers: LayersIcon,
    Bot: BotIcon,
    Zap: ZapIcon,
    Settings: SettingsIcon,
    Smartphone: SmartphoneIcon,
    Code2: Code2Icon,
    Palette: PaletteIcon,
    Plug: PlugIcon,
    Lightbulb: LightbulbIcon,
    // metric icons
    Shield: ShieldIcon,
    TrendingUp: TrendingUpIcon,
    Rocket: RocketIcon,
    Star: StarIcon,
    Calendar: CalendarIcon,
    // industry icons
    Banknote: BanknoteIcon,
    HeartPulse: HeartPulseIcon,
    Cloud: CloudIcon,
    ShoppingCart: ShoppingCartIcon,
    BrainCircuit: BrainCircuitIcon,
    Truck: TruckIcon,
    // tech pillar icons
    Gauge: GaugeIcon,
    ArrowUpRight: ArrowUpRightIcon,
    Sparkles: SparklesIcon,
    Lock: LockIcon,
  };

  const Icon = map[name] ?? GlobeIcon;
  return <Icon size={size} className={className} style={style} />;
}
