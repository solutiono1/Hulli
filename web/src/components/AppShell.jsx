"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import { useAccount } from "wagmi";

const NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/send", label: "Send" },
];

function shortAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function AppShell({ children }) {
  const pathname = usePathname();
  const { logout } = usePrivy();
  const { address } = useAccount();

  return (
    <div className="flex flex-1 bg-background">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-hairline px-6 py-8 lg:flex">
        <Link href="/" className="font-serif text-2xl text-ink">
          Hulli
        </Link>
        <nav className="mt-10 flex flex-col gap-1">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-4 py-2.5 text-[14px] font-medium transition-colors ${
                  active
                    ? "bg-white text-ink shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                    : "text-body hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex items-center justify-between rounded-xl border border-card-border bg-white px-4 py-3">
          <span className="font-mono text-[12px] text-body">
            {address ? shortAddress(address) : "..."}
          </span>
          <button
            onClick={logout}
            className="text-[12px] font-semibold text-kicker hover:underline"
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 px-6 py-10 sm:px-10 lg:px-14">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between lg:hidden">
          <Link href="/" className="font-serif text-xl text-ink">
            Hulli
          </Link>
          <button
            onClick={logout}
            className="text-[13px] font-semibold text-kicker hover:underline"
          >
            Sign out
          </button>
        </div>
        <div className="mx-auto mt-6 max-w-5xl lg:mt-0">{children}</div>
      </main>
    </div>
  );
}
