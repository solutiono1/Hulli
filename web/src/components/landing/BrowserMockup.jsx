"use client";

const CORRIDOR_TILES = [
  { code: "NGN", name: "Nigeria", amount: "398,554", active: true },
  { code: "KES", name: "Kenya", amount: "32,118", active: false },
  { code: "UGX", name: "Uganda", amount: "924,300", active: false },
  { code: "TZS", name: "Tanzania", amount: "641,870", active: false },
];

const TIMELINE = [
  { who: "Hulli", side: "left", text: "Redeeming 248.60 sUSDS back to USDC on Base." },
  { who: "Mum", side: "right", text: "Did it go through?" },
  { who: "Hulli", side: "left", text: "USDC handed to Paycrest. Order 8841 created." },
  { who: "Mum", side: "right", text: "Okay, I will stop worrying now." },
  { who: "Hulli", side: "left", text: "398,554 NGN delivered to GTBank 0123." },
  { who: "Mum", side: "right", text: "Perfect. That is all I needed to see." },
];

const PIPELINE = ["Redeem", "USDC", "Paycrest", "Bank"];

export default function BrowserMockup() {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-sky p-3 shadow-[0_30px_60px_rgba(0,0,0,0.25)] sm:p-6">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/images/hero-temple-sky.png')] bg-cover bg-center"
      />
      <div className="relative overflow-hidden rounded-xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.18)]">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-hairline bg-chrome px-3 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5A2A2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E9CF9E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#A9CBA4]" />
          </div>
          <div className="hidden items-center gap-2 text-muted sm:flex">
            <span className="text-[13px]">&#8249;</span>
            <span className="text-[13px]">&#8250;</span>
          </div>
          <div className="mx-auto flex h-7 w-full max-w-sm items-center justify-center rounded-md bg-white text-[12px] text-body">
            hulli.app
          </div>
          <span className="hidden text-[12px] text-muted sm:inline">+</span>
        </div>

        {/* Window body */}
        <div className="relative grid grid-cols-1 gap-3 p-3 lg:grid-cols-[1.35fr_1fr]">
          <div className="grid grid-cols-2 gap-3">
            {CORRIDOR_TILES.map((tile) => (
              <div
                key={tile.code}
                className={`flex min-h-[120px] flex-col justify-between rounded-xl p-4 sm:min-h-[150px] ${
                  tile.active ? "bg-primary" : "bg-primary-tint/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${
                      tile.active ? "text-white/90" : "text-kicker"
                    }`}
                  >
                    {tile.name}
                  </span>
                  {tile.active ? (
                    <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-semibold text-white">
                      sending
                    </span>
                  ) : null}
                </div>
                <div>
                  <p
                    className={`text-[20px] font-semibold leading-none sm:text-[24px] ${
                      tile.active ? "text-white" : "text-ink/70"
                    }`}
                  >
                    {tile.amount}
                  </p>
                  <p
                    className={`mt-1 text-[11px] ${
                      tile.active ? "text-white/80" : "text-ink/50"
                    }`}
                  >
                    {tile.code} on arrival
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Proof panel */}
          <div className="flex flex-col rounded-xl border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline px-3 py-2.5">
              <span className="rounded-md border border-hairline px-2 py-1 text-[11px] text-body">
                Nigeria NGN
              </span>
              <span className="text-[11px] text-muted">Receipt 8841</span>
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-3">
              {TIMELINE.map((entry, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${
                    entry.side === "right" ? "items-end" : "items-start"
                  }`}
                >
                  <span className="mb-1 text-[10px] text-muted">{entry.who}</span>
                  <p
                    className={`max-w-[88%] rounded-lg px-2.5 py-1.5 text-[11px] leading-snug ${
                      entry.side === "right"
                        ? "bg-primary text-white"
                        : "bg-chrome text-body"
                    }`}
                  >
                    {entry.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Floating pipeline bar */}
          <div className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black px-2 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
            {PIPELINE.map((step, i) => (
              <span
                key={step}
                className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                  i === PIPELINE.length - 1
                    ? "bg-primary text-ink"
                    : "text-white/70"
                }`}
              >
                {step}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
