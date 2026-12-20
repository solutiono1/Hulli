"use client";

export function Chevron({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 ${className}`}
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function ArrowRight({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 ${className}`}
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const PILL_VARIANTS = {
  light: "bg-white text-ink hover:bg-[#F5EEDD]",
  dark: "bg-black text-white hover:bg-[#2D2D2D]",
  frost:
    "bg-white/15 text-white backdrop-blur-sm border border-white/30 hover:bg-white/25",
};

export function Pill({
  children,
  variant = "light",
  withChevron = false,
  className = "",
  as = "button",
  ...props
}) {
  const Tag = as;
  return (
    <Tag
      {...props}
      className={`inline-flex h-12 items-center justify-center gap-1.5 rounded-full px-7 text-[15px] font-semibold transition-colors active:scale-[0.98] disabled:opacity-50 ${PILL_VARIANTS[variant]} ${className}`}
    >
      {children}
      {withChevron ? <Chevron /> : null}
    </Tag>
  );
}

/* Eyebrow dialect 1: short rules either side, used over illustration. */
export function RuledEyebrow({ children }) {
  return (
    <div className="flex items-center justify-center gap-4 text-white/80">
      <span className="h-px w-8 bg-white/40" />
      <span className="text-[13px] font-medium">{children}</span>
      <span className="h-px w-8 bg-white/40" />
    </div>
  );
}

/* Eyebrow dialect 2: amber pill with a leading dot, used on cream. */
export function AmberEyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-primary-tint px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-kicker">
      <span className="h-1.5 w-1.5 rounded-full bg-kicker" />
      {children}
    </span>
  );
}

/* Eyebrow dialect 3: plain uppercase letterspaced, used inside white cards. */
export function PlainEyebrow({ children }) {
  return (
    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-kicker">
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, lines, children }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      {eyebrow}
      <h2 className="font-serif text-4xl font-normal leading-[1.05] tracking-tight text-ink sm:text-5xl">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
      {children ? (
        <p className="max-w-[560px] text-[17px] leading-relaxed text-body">
          {children}
        </p>
      ) : null}
    </div>
  );
}
