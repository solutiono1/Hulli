"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import { useAccount } from "wagmi";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  ReceiptText,
  BookOpen,
  Building2,
  ChevronDown,
  Code2,
  FileBarChart,
  KeyRound,
  LayoutGrid,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Sprout,
  Users,
  Wallet,
  Webhook,
  X,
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
      { label: "Transactions", href: "/history", icon: ReceiptText, live: true },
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

/* The mark: a single open spiral, standing for "huli" (Hawaiian for
   turn/convert) rather than a letterform. See docs/brand/hulli-mark.svg
   for the standalone asset this is drawn from. */
function HulliMark({ className }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className}>
      <path
        d="M50.00,44.00 L50.91,43.63 L51.92,43.41 L53.00,43.35 L54.14,43.47 L55.30,43.79 L56.45,44.31 L57.55,45.04 L58.57,45.97 L59.46,47.09 L60.21,48.38 L60.77,49.83 L61.11,51.40 L61.22,53.07 L61.07,54.79 L60.66,56.53 L59.97,58.24 L59.00,59.89 L57.76,61.41 L56.26,62.78 L54.53,63.95 L52.60,64.88 L50.49,65.53 L48.25,65.87 L45.92,65.88 L43.56,65.55 L41.21,64.86 L38.93,63.81 L36.78,62.41 L34.81,60.68 L33.07,58.63 L31.61,56.29 L30.49,53.72 L29.72,50.96 L29.36,48.05 L29.42,45.06 L29.92,42.05 L30.86,39.08 L32.25,36.23 L34.06,33.55 L36.29,31.12 L38.88,29.00 L41.80,27.23 L45.00,25.88 L48.43,24.98 L52.00,24.58 L55.66,24.69 L59.32,25.34 L62.91,26.51 L66.35,28.22 L69.56,30.44 L72.47,33.13 L75.00,36.25 L77.10,39.76 L78.69,43.59 L79.74,47.66 L80.21,51.90 L80.06,56.23 L79.29,60.55 L77.90,64.77 L75.89,68.81"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HulliWordmark({ className, markClassName }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <HulliMark className={markClassName ?? "h-5 w-5 text-ink"} />
      Hulli
    </span>
  );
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

/* Transactions is the only page with real searchable data (Recipients isn't
   built), so this is a quick-nav into it rather than a global index: typing
   anywhere and hitting Enter jumps to /history filtered, and while already
   on /history it filters live. The query lives in the URL, not local state,
   so a search is linkable and survives a refresh. useSearchParams needs its
   own Suspense boundary or every page this shell renders on loses static
   prerendering, same reason Greeting above gets one. */
function SearchBar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const onHistory = pathname === "/history";
  // On /history the URL is the only source of truth, so the field always
  // reflects it exactly. Off /history there's nothing to filter yet, so a
  // draft lives in local state until Enter sends it there.
  const [draft, setDraft] = useState("");
  const value = onHistory ? searchParams.get("q") ?? "" : draft;

  function handleChange(e) {
    const next = e.target.value;
    if (onHistory) {
      const params = new URLSearchParams(searchParams.toString());
      if (next) params.set("q", next);
      else params.delete("q");
      const qs = params.toString();
      router.replace(`/history${qs ? `?${qs}` : ""}`, { scroll: false });
    } else {
      setDraft(next);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    router.push(`/history?q=${encodeURIComponent(trimmed)}`);
    setDraft("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative mx-auto hidden w-full max-w-md md:block"
    >
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        strokeWidth={1.75}
      />
      <input
        value={value}
        onChange={handleChange}
        placeholder="Search payouts or senders"
        aria-label="Search transactions"
        className="w-full rounded-full border border-card-border bg-chrome py-2 pl-10 pr-4 text-[13px] text-ink outline-none placeholder:text-muted/80 focus:border-primary"
      />
    </form>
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

/* The nav list is shared by the permanent desktop sidebar and the mobile
   drawer below, so the two never drift out of sync. */
function SidebarContent({ pathname, address, logout, onNavigate }) {
  return (
    <>
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="mb-5">
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
              {group.title}
            </p>
            <div className="flex flex-col gap-0.5" onClick={onNavigate}>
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
        <div onClick={onNavigate}>
          <NavRow item={ACCOUNT_ITEM} active={pathname === "/settings"} />
        </div>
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
    </>
  );
}

/* Below the lg breakpoint the permanent sidebar is hidden, so without this
   there was no way to reach Send, Settings, or anything else on a phone.
   Opens as a drawer over a blurred backdrop, closes on backdrop click, the
   X, Escape, or navigating anywhere. */
function MobileNav({ open, onClose, pathname, address, logout }) {
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
      />
      <aside className="absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col bg-white shadow-[0_0_40px_rgba(0,0,0,0.15)]">
        <div className="flex items-center justify-between px-6 py-6">
          <Link href="/" onClick={onClose}>
            <HulliWordmark className="font-serif text-[22px] text-ink" />
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full p-1.5 text-muted hover:bg-chrome hover:text-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
        <SidebarContent
          pathname={pathname}
          address={address}
          logout={logout}
          onNavigate={onClose}
        />
      </aside>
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
  // The drawer remembers which route it was opened on, so navigating away
  // closes it without a setState-in-effect round trip.
  const [menuOpenedOn, setMenuOpenedOn] = useState(null);
  const menuOpen = menuOpenedOn !== null && menuOpenedOn === pathname;
  const setMenuOpen = (open) => setMenuOpenedOn(open ? pathname : null);

  return (
    <div className="flex h-dvh overflow-hidden bg-app-surface">
      <aside className="hidden w-[248px] shrink-0 flex-col border-r border-hairline bg-white lg:flex">
        <div className="px-6 py-6">
          <Link href="/">
            <HulliWordmark className="font-serif text-[22px] text-ink" />
          </Link>
        </div>
        <SidebarContent
          pathname={pathname}
          address={address}
          logout={logout}
        />
      </aside>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
        address={address}
        logout={logout}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex shrink-0 items-center gap-3 border-b border-hairline bg-white px-4 py-3.5 sm:gap-4 sm:px-6">
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="rounded-lg p-1.5 text-ink hover:bg-chrome lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <Link href="/" className="lg:hidden">
            <HulliWordmark
              className="font-serif text-xl text-ink"
              markClassName="h-[18px] w-[18px] text-ink"
            />
          </Link>
          <p className="hidden shrink-0 text-[15px] text-ink sm:block">
            <Suspense fallback={<span className="opacity-0">Welcome</span>}>
              <Greeting name={email ? email.split("@")[0] : null} />
            </Suspense>
          </p>
          <Suspense
            fallback={
              <div className="relative mx-auto hidden w-full max-w-md md:block">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  strokeWidth={1.75}
                />
                <input
                  disabled
                  placeholder="Search payouts or senders"
                  className="w-full cursor-not-allowed rounded-full border border-card-border bg-chrome py-2 pl-10 pr-4 text-[13px] text-ink placeholder:text-muted/80"
                />
              </div>
            }
          >
            <SearchBar />
          </Suspense>
          <div className="ml-auto shrink-0">
            <AccountMenu email={email} address={address} logout={logout} />
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
