"use client";

import { useState, useSyncExternalStore } from "react";
import PageGate from "@/components/app/PageGate";
import { Card, SoonBadge } from "@/components/app/ui";
import { Pill } from "@/components/landing/ui";

const STORAGE_KEY = "hulli-api-keys";
const listeners = new Set();

function readKeys() {
  if (typeof window === "undefined") return "[]";
  return window.localStorage.getItem(STORAGE_KEY) || "[]";
}

function subscribe(onChange) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function saveKeys(keys) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
  listeners.forEach((listener) => listener());
}

/* Reading localStorage during render needs useSyncExternalStore, not an
   effect + setState: that pattern triggers a cascading-render lint error
   and risks a hydration mismatch, since the server never has this value. */
function useKeys() {
  const raw = useSyncExternalStore(
    subscribe,
    readKeys,
    () => "[]",
  );
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function randomHex(bytes) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

function formatDate(ms) {
  return new Date(ms).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ApiKeysPage() {
  const keys = useKeys();
  const [freshKey, setFreshKey] = useState(null);
  const [copied, setCopied] = useState(false);

  function generate() {
    const secret = `hulli_test_${randomHex(24)}`;
    const entry = {
      id: crypto.randomUUID(),
      last4: secret.slice(-4),
      createdAt: Date.now(),
    };
    saveKeys([entry, ...keys]);
    setFreshKey(secret);
    setCopied(false);
  }

  function revoke(id) {
    saveKeys(keys.filter((k) => k.id !== id));
  }

  function copy() {
    if (!freshKey) return;
    navigator.clipboard?.writeText(freshKey);
    setCopied(true);
  }

  return (
    <PageGate
      title="API keys"
      subtitle="For calling Hulli programmatically, once there is an API to call."
    >
      <Card className="mt-6 border-primary-tint bg-primary-tint/25">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[15px] font-semibold text-ink">
              There is no live API yet
            </p>
            <p className="mt-2 max-w-xl text-sm text-body">
              Every send, balance read and receipt lookup you have seen so far
              happens by reading and writing Base directly from this browser.
              Nothing here calls a Hulli server, so a key generated below
              cannot authenticate anything today. It is real infrastructure,
              built ahead of the API documented on the Docs page, not a
              working integration.
            </p>
          </div>
          <SoonBadge />
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <Card>
          <p className="text-[15px] font-semibold text-ink">Generate a key</p>
          <p className="mt-1 text-sm text-body">
            Shown once, in full, the way a real key should be. After that only
            the last 4 characters are kept, here on this device.
          </p>
          <Pill variant="dark" className="mt-4" onClick={generate}>
            Generate new key
          </Pill>

          {freshKey ? (
            <div className="mt-5 rounded-xl border border-card-border bg-chrome p-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
                Copy it now, it will not be shown again
              </p>
              <div className="flex items-center justify-between gap-3">
                <code className="truncate text-[13px] text-ink">
                  {freshKey}
                </code>
                <button
                  type="button"
                  onClick={copy}
                  className="shrink-0 text-[12px] font-semibold text-primary"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          ) : null}
        </Card>

        <Card>
          <p className="text-[15px] font-semibold text-ink">Your keys</p>
          <p className="mt-1 text-sm text-body">
            {keys.length === 0
              ? "No keys yet."
              : `${keys.length} key${keys.length === 1 ? "" : "s"} on this device.`}
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {keys.map((k) => (
              <div
                key={k.id}
                className="flex items-center justify-between rounded-xl border border-card-border px-4 py-3"
              >
                <div>
                  <p className="font-mono text-[13px] text-ink">
                    hulli_test_...{k.last4}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    Created {formatDate(k.createdAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => revoke(k.id)}
                  className="text-[12px] font-semibold text-signal-red"
                >
                  Revoke
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageGate>
  );
}
