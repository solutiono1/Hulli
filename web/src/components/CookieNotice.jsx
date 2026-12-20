"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const STORAGE_KEY = "hulli-cookie-notice-seen";

function subscribe(callback) {
  window.addEventListener("hulli-cookie-notice-dismissed", callback);
  return () => window.removeEventListener("hulli-cookie-notice-dismissed", callback);
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) === null;
}

function getServerSnapshot() {
  return false;
}

export default function CookieNotice() {
  const pathname = usePathname();
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, "1");
    window.dispatchEvent(new Event("hulli-cookie-notice-dismissed"));
  }

  // /preview exists to be screenshotted for the landing page; a consent
  // banner has no business in that shot.
  if (!visible || pathname === "/preview") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4">
      <div className="flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-card-border bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-body">
          Hulli uses minimal cookies and local storage, mainly through Privy
          to keep you signed in. No advertising trackers. See the{" "}
          <Link href="/privacy" className="underline">
            Privacy &amp; Cookie Policy
          </Link>
          .
        </p>
        <button
          onClick={dismiss}
          className="shrink-0 rounded-full bg-black px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#2D2D2D]"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
