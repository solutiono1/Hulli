"use client";

/* A preview of the Hulli app UI, rendered as real markup rather than a bitmap so
   it stays crisp and responsive. Figures are illustrative; the landing page says
   so in a caption directly beneath this card. */

const SIDEBAR = [
  {
    label: "General",
    items: ["Overview", "Balance", "Cash out", "Senders", "Settings"],
  },
  {
    label: "Corridors",
    items: ["Nigeria NGN", "Kenya KES", "Uganda UGX", "Tanzania TZS"],
  },
];

export const PREVIEW_TABS = [
  { id: "balance", label: "Balance" },
  { id: "yield", label: "Growth" },
  { id: "cashout", label: "Cash out" },
  { id: "proof", label: "Proof" },
];

const PANELS = {
  balance: {
    title: "Your money",
    subtitle: "Everything you hold and everything you have moved, in one place.",
    action: "New cash-out",
    stats: [
      { label: "Balance", value: "248.60", unit: "USDC", delta: "+2.1%", up: true },
      { label: "This month", value: "5.12", unit: "USDC", delta: "+2.1%", up: true },
      { label: "Cashed out", value: "180,400", unit: "NGN", delta: "3 payouts", up: null },
      { label: "Corridors open", value: "4", unit: "live", delta: "NGN KES UGX TZS", up: null },
    ],
    chartTitle: "Balance over time",
    chartNote: "Grows while it sits, because of the asset held.",
    points: [18, 22, 20, 28, 34, 31, 42, 48, 46, 58, 64, 72],
    head: ["#", "Activity", "From", "Corridor", "Date", "Amount", "Status"],
    rows: [
      ["1", "Stipend received", "Mum", "Nigeria NGN", "Dec 18, 2026", "60.00 USDC", "Settled"],
      ["2", "Cash-out to GTBank", "You", "Nigeria NGN", "Dec 16, 2026", "92,400 NGN", "Delivered"],
      ["3", "Client payment", "Adeyemi O.", "Kenya KES", "Dec 14, 2026", "120.00 USDC", "Settled"],
      ["4", "Cash-out to M-Pesa", "You", "Kenya KES", "Dec 11, 2026", "9,850 KES", "Delivered"],
    ],
  },
  yield: {
    title: "Balance growth",
    subtitle: "Held as a yield-bearing stablecoin. Not interest, the asset itself.",
    action: "View holding",
    stats: [
      { label: "Held as", value: "sUSDS", unit: "on Base", delta: "ERC-4626", up: null },
      { label: "Redeemable now", value: "248.60", unit: "USDC", delta: "+2.1%", up: true },
      { label: "Since you joined", value: "5.12", unit: "USDC", delta: "41 days", up: true },
      { label: "Fees we take", value: "0", unit: "on growth", delta: "none", up: null },
    ],
    chartTitle: "Redeemable value",
    chartNote: "What the token converts back to, not a promised rate.",
    points: [40, 41, 42, 44, 45, 47, 49, 52, 55, 59, 64, 70],
    head: ["#", "Event", "Token", "Converted", "Date", "Value", "Status"],
    rows: [
      ["1", "Deposit wrapped", "USDC to sUSDS", "60.00", "Dec 18, 2026", "60.00 USDC", "Held"],
      ["2", "Value recalculated", "sUSDS", "auto", "Dec 17, 2026", "248.60 USDC", "Held"],
      ["3", "Redeemed to cash out", "sUSDS to USDC", "92.00", "Dec 16, 2026", "92.00 USDC", "Redeemed"],
      ["4", "Deposit wrapped", "USDC to sUSDS", "120.00", "Dec 14, 2026", "120.00 USDC", "Held"],
    ],
  },
  cashout: {
    title: "Cash out",
    subtitle: "Redeemed to USDC, then routed through Paycrest's licensed rails.",
    action: "Start cash-out",
    stats: [
      { label: "Available", value: "248.60", unit: "USDC", delta: "ready", up: null },
      { label: "Rate today", value: "1,604", unit: "NGN / USDC", delta: "Paycrest", up: null },
      { label: "Typical arrival", value: "< 5", unit: "minutes", delta: "last 3 payouts", up: null },
      { label: "Funds we hold", value: "0", unit: "ever", delta: "non-custodial", up: null },
    ],
    chartTitle: "Payouts by corridor",
    chartNote: "Never a P2P trade, so it does not read as crypto to your bank.",
    points: [12, 20, 16, 30, 26, 38, 35, 44, 40, 52, 48, 60],
    head: ["#", "Payout", "Bank", "Corridor", "Date", "Received", "Status"],
    rows: [
      ["1", "Cash-out", "GTBank 0123", "Nigeria NGN", "Dec 16, 2026", "92,400 NGN", "Delivered"],
      ["2", "Cash-out", "M-Pesa 07xx", "Kenya KES", "Dec 11, 2026", "9,850 KES", "Delivered"],
      ["3", "Cash-out", "Stanbic 4471", "Uganda UGX", "Dec 04, 2026", "286,000 UGX", "Delivered"],
      ["4", "Cash-out", "CRDB 8820", "Tanzania TZS", "Nov 28, 2026", "151,200 TZS", "Delivered"],
    ],
  },
  proof: {
    title: "Proof of delivery",
    subtitle: "Whoever sent it sees that it landed. Not every line you spend.",
    action: "Share a receipt",
    stats: [
      { label: "Senders", value: "3", unit: "people", delta: "mum, 2 clients", up: null },
      { label: "Receipts", value: "12", unit: "issued", delta: "all verifiable", up: null },
      { label: "Shared", value: "4", unit: "by you", delta: "you chose", up: null },
      { label: "Kept private", value: "8", unit: "by default", delta: "not shared", up: null },
    ],
    chartTitle: "Receipts issued",
    chartNote: "Selective disclosure, not spend surveillance.",
    points: [8, 10, 14, 13, 18, 22, 21, 26, 30, 29, 34, 38],
    head: ["#", "Receipt", "Sender sees", "Corridor", "Date", "Amount", "Status"],
    rows: [
      ["1", "Stipend arrived", "Shared with Mum", "Nigeria NGN", "Dec 18, 2026", "60.00 USDC", "Delivered"],
      ["2", "Payout landed", "Shared with Mum", "Nigeria NGN", "Dec 16, 2026", "92,400 NGN", "Delivered"],
      ["3", "Invoice settled", "Shared with client", "Kenya KES", "Dec 14, 2026", "120.00 USDC", "Delivered"],
      ["4", "Groceries", "Private", "Nigeria NGN", "Dec 13, 2026", "8,200 NGN", "Private"],
    ],
  },
};

const STATUS_TONE = {
  Settled: "bg-signal-green-bg text-signal-green",
  Delivered: "bg-signal-green-bg text-signal-green",
  Redeemed: "bg-signal-green-bg text-signal-green",
  Held: "bg-chrome text-muted",
  Private: "bg-chrome text-muted",
};

function AreaChart({ points }) {
  const width = 460;
  const height = 150;
  const max = Math.max(...points) * 1.15;
  const step = width / (points.length - 1);
  const coords = points.map((p, i) => [i * step, height - (p / max) * height]);
  const line = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `0,${height} ${line} ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="h-[150px] w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hulli-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7B96B" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F7B96B" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#hulli-area)" />
      <polyline
        points={line}
        fill="none"
        stroke="#E29A42"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function StatCard({ stat }) {
  return (
    <div className="rounded-xl border border-hairline bg-white p-3.5">
      <div className="flex items-start justify-between">
        <span className="text-[11px] font-medium text-muted">{stat.label}</span>
        <span className="text-[13px] leading-none text-muted/60">...</span>
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-[22px] font-semibold leading-none text-ink">
          {stat.value}
        </span>
        <span className="text-[11px] text-muted">{stat.unit}</span>
        {stat.up === true ? (
          <span className="ml-1 rounded-md bg-signal-green-bg px-1.5 py-0.5 text-[10px] font-semibold text-signal-green">
            {stat.delta}
          </span>
        ) : null}
      </div>
      {stat.up !== true ? (
        <p className="mt-2 text-[10px] leading-snug text-muted">{stat.delta}</p>
      ) : null}
    </div>
  );
}

export default function AppPreview({ tab = "balance" }) {
  const panel = PANELS[tab] ?? PANELS.balance;

  return (
    <div className="min-w-[940px] bg-white text-left">
      {/* Top bar */}
      <div className="flex items-center gap-4 border-b border-hairline px-5 py-3">
        <span className="font-serif text-[15px] font-medium text-ink">Hulli</span>
        <div className="flex h-8 flex-1 items-center gap-2 rounded-lg bg-chrome px-3">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-3.5 w-3.5 text-muted"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="text-[12px] text-muted">
            Search payouts or senders
          </span>
          <span className="ml-auto rounded border border-hairline bg-white px-1.5 py-0.5 text-[10px] text-muted">
            Ctrl F
          </span>
        </div>
        <span className="text-[12px] text-muted">Share</span>
        <div className="flex items-center gap-2 rounded-lg border border-hairline px-2 py-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-tint text-[10px] font-semibold text-kicker">
            AO
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-medium text-ink">Amara Okafor</p>
            <p className="text-[10px] text-muted">amara@student.ng</p>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-48 shrink-0 border-r border-hairline px-3 py-4">
          {SIDEBAR.map((group) => (
            <div key={group.label} className="mb-5">
              <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                {group.label}
              </p>
              {group.items.map((item, i) => (
                <p
                  key={item}
                  className={`rounded-md px-2 py-1.5 text-[12px] ${
                    group.label === "General" && i === 0
                      ? "bg-chrome font-medium text-ink"
                      : "text-body"
                  }`}
                >
                  {item}
                </p>
              ))}
            </div>
          ))}
        </aside>

        {/* Main */}
        <div className="flex-1 px-5 py-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-[15px] font-semibold text-ink">
                {panel.title}
              </h3>
              <p className="mt-0.5 text-[11px] text-muted">{panel.subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg border border-hairline px-2.5 py-1.5 text-[11px] text-body">
                December 2026
              </span>
              <span className="rounded-lg bg-black px-2.5 py-1.5 text-[11px] font-medium text-white">
                {panel.action}
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-3">
            <div className="col-span-2 grid grid-cols-2 gap-3">
              {panel.stats.map((stat) => (
                <StatCard key={stat.label} stat={stat} />
              ))}
            </div>
            <div className="col-span-3 rounded-xl border border-hairline bg-white p-3.5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[12px] font-semibold text-ink">
                    {panel.chartTitle}
                  </p>
                  <p className="text-[10px] text-muted">{panel.chartNote}</p>
                </div>
                <span className="rounded-lg border border-hairline px-2 py-1 text-[10px] text-muted">
                  This year
                </span>
              </div>
              <AreaChart points={panel.points} />
              <div className="flex justify-between px-1 text-[9px] text-muted">
                {["Jan", "Apr", "Jul", "Oct", "Dec"].map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline px-3.5 py-2.5">
              <span className="rounded-lg border border-hairline px-2 py-1 text-[11px] text-body">
                Filter
              </span>
              <span className="text-[11px] text-muted">View all</span>
            </div>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {panel.head.map((h) => (
                    <th
                      key={h}
                      className="border-b border-hairline px-3.5 py-2 text-left text-[10px] font-medium text-muted"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {panel.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => {
                      const isStatus = i === row.length - 1;
                      return (
                        <td
                          key={i}
                          className="border-b border-hairline px-3.5 py-2.5 text-[11px] text-body"
                        >
                          {isStatus ? (
                            <span
                              className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${
                                STATUS_TONE[cell] ?? "bg-chrome text-muted"
                              }`}
                            >
                              {cell}
                            </span>
                          ) : (
                            cell
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
