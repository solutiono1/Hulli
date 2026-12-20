"use client";

export function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)] ${className}`}
    >
      {children}
    </div>
  );
}

export function SoonBadge({ label = "Coming soon" }) {
  return (
    <span className="shrink-0 rounded-full bg-chrome px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted">
      {label}
    </span>
  );
}

export function StatCard({ label, value, unit, note, soon = false }) {
  return (
    <div
      className={`rounded-[20px] border border-card-border bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.05)] ${
        soon ? "opacity-70" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] text-muted">{label}</p>
        {soon ? <SoonBadge label="Soon" /> : null}
      </div>
      <p className="mt-3 text-[28px] font-semibold leading-none text-ink">
        {value}
        {unit ? (
          <span className="ml-1.5 text-[13px] font-medium text-muted">
            {unit}
          </span>
        ) : null}
      </p>
      {note ? <p className="mt-2 text-[11px] text-muted">{note}</p> : null}
    </div>
  );
}
