"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import { useAccount } from "wagmi";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  BookOpen,
  Building2,
  ChevronDown,
  Code2,
  FileBarChart,
  KeyRound,
  LayoutGrid,
  LogOut,
  Search,
  Settings,
  ShieldCheck,
  Sprout,
  Users,
  Wallet,
  Webhook,
} from "lucide-react";

/* `live: false` items are real parts of the plan that are not built yet.
   They render greyed out and say so on hover rather than looking clickable:
   see internal/CLAUDE.md, no dead buttons. */
const NAV_GROUPS = [
  {
    title: "General",
    items: [
      { label: "Overview", href: "/dashboard", icon: LayoutGrid, live: true },
      { label: "Send", href: "/send", icon: ArrowUpRight, live: true },
      { label: "Receive", icon: ArrowDownLeft, live: false },
      { label: "Cash out", href: "/cash-out", icon: Banknote, live: true },
      {
        label: "Proof of delivery",
        href: "/proof",
        icon: ShieldCheck,
        live: true,
      },
      { label: "Growth", href: "/growth", icon: Sprout, live: true },
    ],
  },
  {
    title: "For institutions",
    items: [
      { label: "Bulk disbursement", icon: Building2, live: false },
      { label: "Recipients", icon: Users, live: false },
      { label: "Reports", icon: FileBarChart, live: false },
    ],
  },
  {
    title: "Developer",
    items: [
      { label: "API keys", href: "/api-keys", icon: KeyRound, live: true },
      { label: "Webhooks", icon: Webhook, live: false },
      { label: "SDK & MCP server", icon: Code2, live: false },
      { label: "Docs", href: "/docs", icon: BookOpen, live: true },
    ],
  },
];

const ACCOUNT_ITEM = {
  label: "Settings",
  href: "/settings",
  icon: Settings,
  live: true,
};

function shortAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/* Reading the clock during render is an unstable value for the prerender,
   so this sits behind its own Suspense boundary and resolves on the client,
   which is what Next.js 16 asks for. */
function Greeting({ name }) {
  const hour = new Date().getHours();
  const part =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  return (
    <>
      {part}
      {name ? `, ${name}` : ""}
    </>
  );
}

function NavRow({ item, active }) {
  const Icon = item.icon;
  const body = (
    <>
      <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.75} />
      <span className="truncate">{item.label}</span>
    </>
  );

  if (!item.live) {
    return (
      <span
        title="Coming soon"
        aria-disabled="true"
        className="group/soon flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] text-muted/70"
      >
        {body}
        <span className="ml-auto hidden shrink-0 rounded-full bg-chrome px-2 py-0.5 text-[10px] font-semibold text-muted group-hover/soon:inline">
          Soon
        </span>
      </span>
    );
  }

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] transition-colors ${
        active
          ? "bg-primary-tint/50 font-semibold text-ink"
          : "text-body hover:bg-chrome hover:text-ink"
      }`}
    >
      {body}
    </Link>
  );
}

function AccountMenu({ email, address, logout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onDown(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const initials = (email ?? "H").slice(0, 2).toUpperCase();

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-chrome"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-white">
          {initials}
        </span>
        <ChevronDown className="h-4 w-4 text-muted" strokeWidth={2} />
      </button>

      {open ? (
        <div className="absolute right-0 top-11 z-50 w-64 overflow-hidden rounded-2xl border border-card-border bg-white shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
          <div className="border-b border-hairline px-4 py-3">
            <p className="truncate text-[13px] font-semibold text-ink">
              {email ?? "Signed in"}
            </p>
            <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
              {address ? shortAddress(address) : "No wallet yet"}
            </p>
          </div>
          <Link
            href="/settings"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-body hover:bg-chrome"
          >
            <Settings className="h-4 w-4" strokeWidth={1.75} />
            Settings
          </Link>
          <button
            onClick={logout}
            className="flex w-full items-center gap-2.5 border-t border-hairline px-4 py-2.5 text-left text-[13px] text-signal-red hover:bg-chrome"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
            Log out
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* demoEmail/demoAddress are only passed by /preview, the route used to
   generate the marketing screenshot from the real UI rather than a redrawn
   mock. Everywhere else the shell reads the signed-in account. */
export default function AppShell({ children, demoEmail, demoAddress }) {
  const pathname = usePathname();
  const { logout, user } = usePrivy();
  const { address: liveAddress } = useAccount();
  const address = demoAddress ?? liveAddress;
  const email =
    demoEmail ?? user?.email?.address ?? user?.google?.email ?? null;

  return (
    <div className="flex flex-1 bg-app-surface">
      <aside className="hidden w-[248px] shrink-0 flex-col border-r border-hairline bg-white lg:flex">
        <div className="px-6 py-6">
          <Link href="/" className="font-serif text-[22px] text-ink">
            Hulli
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="mb-5">
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                {group.title}
              </p>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <NavRow
                    key={item.label}
                    item={item}
                    active={pathname === item.href}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-hairline p-3">
          <NavRow item={ACCOUNT_ITEM} active={pathname === "/settings"} />
          <div className="mt-2 flex items-center justify-between rounded-xl bg-chrome px-3 py-2.5">
            <span className="truncate font-mono text-[11px] text-body">
              {address ? shortAddress(address) : "..."}
            </span>
            <button
              onClick={logout}
              className="shrink-0 text-[11px] font-semibold text-kicker hover:underline"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-4 border-b border-hairline bg-white px-6 py-3.5">
          <Link href="/" className="font-serif text-xl text-ink lg:hidden">
            Hulli
          </Link>
          <p className="hidden shrink-0 text-[15px] text-ink sm:block">
            <Suspense fallback={<span className="opacity-0">Welcome</span>}>
              <Greeting name={email ? email.split("@")[0] : null} />
            </Suspense>
          </p>
          <div className="relative mx-auto hidden w-full max-w-md md:block">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              strokeWidth={1.75}
            />
            <input
              disabled
              title="Coming soon"
              placeholder="Search payouts or senders"
              className="w-full cursor-not-allowed rounded-full border border-card-border bg-chrome py-2 pl-10 pr-4 text-[13px] text-ink placeholder:text-muted/80"
            />
          </div>
          <div className="ml-auto">
            <AccountMenu email={email} address={address} logout={logout} />
          </div>
        </header>

        <main className="flex-1 px-6 py-8 sm:px-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
