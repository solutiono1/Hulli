"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { usePrivy } from "@privy-io/react-auth";
import BrowserMockup from "@/components/landing/BrowserMockup";
import {
  AmberEyebrow,
  ArrowRight,
  Pill,
  PlainEyebrow,
  SectionHeading,
} from "@/components/landing/ui";

const WORDMARKS = [
  "Base",
  "Paycrest",
  "Privy",
  "NGN Nigeria",
  "KES Kenya",
  "UGX Uganda",
  "TZS Tanzania",
];

const STEPS = [
  {
    n: "01",
    title: "Sign in with your email",
    status: "live",
    body: "No wallet to install, no seed phrase to lose. A Base wallet is created for you in the background.",
  },
  {
    n: "02",
    title: "It grows while it sits",
    status: "coming next",
    body: "Held as a yield-bearing stablecoin. The balance rises because of the asset, never a rate we promise you.",
  },
  {
    n: "03",
    title: "Cash out to local money",
    status: "coming next",
    body: "Redeemed to USDC, then routed through Paycrest. Never a P2P trade, so it does not look like crypto to a bank.",
  },
];

const FACTS = [
  {
    label: "Corridors live",
    value: "4",
    lead: "NGN, KES, UGX, TZS",
    body: "Confirmed on Paycrest's own active-corridors list. No other currency is promised until it is verified.",
  },
  {
    label: "Funds we custody",
    value: "0",
    lead: "non-custodial, always",
    body: "Every cash-out routes through Paycrest's licensed rails. Hulli never holds your money, by design.",
  },
  {
    label: "Seed phrases to keep",
    value: "0",
    lead: "the wallet is invisible",
    body: "Students sign in the way they sign in to anything else. The web3 part stays out of their way.",
  },
];

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Corridors", href: "#corridors" },
      { label: "Growth", href: "#growth" },
      { label: "Proof of delivery", href: "#proof" },
    ],
  },
  {
    title: "Built with",
    links: [
      { label: "Base", href: "https://base.org", external: true },
      { label: "Paycrest", href: "https://paycrest.io", external: true },
      { label: "Privy", href: "https://privy.io", external: true },
    ],
  },
  {
    title: "Hackathon",
    links: [
      {
        label: "Zura Hack: Beta Edition",
        href: "https://zura.com.ng/hackathon/beta-edition",
        external: true,
      },
      {
        label: "Source on GitHub",
        href: "https://github.com/solutiono1/Hulli",
        external: true,
      },
    ],
  },
  {
    title: "Honesty",
    links: [
      { label: "What works today", href: "#how-it-works" },
      { label: "What is still coming", href: "#how-it-works" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy & Cookie Policy", href: "/privacy" },
    ],
  },
];

const REPO = "https://github.com/solutiono1/Hulli";

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="text-[15px] text-white/90 transition-colors hover:text-white"
    >
      {children}
    </a>
  );
}

function Wordmarks({ tone = "cream" }) {
  const tint = tone === "cream" ? "text-ink/55" : "text-ink/70";
  return (
    <div
      className="group relative overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="flex w-max animate-marquee items-center gap-x-10 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-x-10 pr-10"
          >
            {WORDMARKS.map((name) => (
              <span
                key={name}
                className={`whitespace-nowrap text-[17px] font-semibold tracking-tight ${tint}`}
              >
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const { ready, authenticated, user, login } = usePrivy();
  const router = useRouter();
  const address = user?.wallet?.address;
  const signedInLabel = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : "Signed in";

  useEffect(() => {
    if (ready && authenticated) router.push("/dashboard");
  }, [ready, authenticated, router]);

  return (
    <div className="flex flex-1 flex-col bg-background font-sans">
      {/* 1 + 2. Nav and hero, over the painted backdrop */}
      <section className="relative">
        <Image
          src="/images/hero-temple-sky.png"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/5 to-background" />

        <nav className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-6">
          <div className="flex items-center gap-8">
            <span className="font-serif text-xl font-medium text-white">
              Hulli
            </span>
            <div className="hidden items-center gap-6 lg:flex">
              <NavLink href="#how-it-works">How it works</NavLink>
              <NavLink href="#corridors">Corridors</NavLink>
              <NavLink href="#growth">Growth</NavLink>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden items-center gap-6 lg:flex">
              <NavLink href="#proof">Proof</NavLink>
              <NavLink href={REPO}>Source</NavLink>
            </div>
            <Pill
              variant="light"
              withChevron
              disabled={!ready}
              onClick={authenticated ? () => router.push("/dashboard") : login}
            >
              {authenticated ? signedInLabel : "Get started"}
            </Pill>
          </div>
        </nav>

        <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center gap-7 px-6 pt-14 text-center">
          <h1 className="font-serif text-[44px] font-normal leading-[1.02] tracking-tight text-white sm:text-[76px]">
            <span className="block">Turn stablecoin into</span>
            <span className="block">spendable money</span>
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Pill variant="frost" withChevron as="a" href="#how-it-works">
              See how it works
            </Pill>
            <Pill
              variant="light"
              withChevron
              disabled={!ready}
              onClick={login}
            >
              {authenticated ? "You are signed in" : "Get started"}
            </Pill>
          </div>
        </div>

        {/* A real screenshot of the running app (scripts/shoot-preview.mjs
            captures the /preview route), shown in a laptop and smoked out at
            the bottom so the UI runs off the edge of the sky. */}
        <div className="relative z-10 mx-auto mt-14 w-full max-w-[1120px] px-6">
          <div
            className="relative"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 62%, rgba(0,0,0,0.35) 85%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 62%, rgba(0,0,0,0.35) 85%, transparent 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-10 top-10 bottom-0 rounded-[40px] bg-black/35 blur-3xl"
            />
            <div className="relative rounded-t-[20px] bg-gradient-to-b from-[#3A3A3C] to-[#1D1D1F] p-2.5 pb-0 shadow-[0_40px_90px_rgba(0,0,0,0.45)] sm:rounded-t-[24px] sm:p-3 sm:pb-0">
              <div className="overflow-hidden rounded-t-[12px] bg-white">
                <Image
                  src="/images/app-preview.png"
                  alt="The Hulli dashboard: balance, growth on the balance, and the wallet it was paid into"
                  width={2880}
                  height={1800}
                  priority
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust band */}
      <section id="corridors" className="scroll-mt-10 px-6 pb-8 pt-16">
        <p className="mb-10 text-center text-[17px] text-muted">
          What Hulli runs on, and where it pays out
        </p>
        <div className="mx-auto max-w-[1200px]">
          <Wordmarks />
        </div>
        <p className="mx-auto mt-8 max-w-[620px] text-center text-xs text-muted">
          Product preview above uses illustrative figures, not live balances.
          Corridors are confirmed against Paycrest&apos;s active list.
        </p>
      </section>

      {/* 4. Feature card: growth */}
      <section id="growth" className="scroll-mt-10 px-6 py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] lg:grid-cols-[42%_1fr]">
          <div className="relative min-h-[360px] p-6 lg:p-8">
            <div className="relative h-full w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/portrait-franklin.png"
                alt="Painted portrait in the style of money engraving"
                width={720}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-10 top-10 h-28 w-24 overflow-hidden rounded-xl border-2 border-white shadow-[0_8px_20px_rgba(0,0,0,0.2)]">
              <Image
                src="/images/portrait-generic-statesman.png"
                alt="Second painted portrait, inset"
                width={200}
                height={260}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col items-start justify-center gap-5 p-8 lg:p-14">
            <PlainEyebrow>Required, not optional</PlainEyebrow>
            <h2 className="font-serif text-[34px] font-normal leading-[1.08] tracking-tight text-ink sm:text-[44px]">
              Money has always grown quietly, in the right hands
            </h2>
            <p className="max-w-[460px] text-[16px] leading-relaxed text-body">
              Hulli holds your balance as a yield-bearing stablecoin, so it
              grows just by sitting there. We never call that interest, because
              it is not: it is the asset itself appreciating, and it ships with
              every account rather than as an upsell.
            </p>
            <button
              onClick={login}
              disabled={!ready}
              className="mt-2 inline-flex items-center gap-3 text-[15px] font-semibold text-ink disabled:opacity-50"
            >
              Get started
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-chrome">
                <ArrowRight />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Cash-out and proof, with the browser mockup */}
      <section id="cashout" className="scroll-mt-10 px-6 py-24">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8">
          <SectionHeading
            lines={["Cash out without", "the bank freeze"]}
          >
            Redeemed to USDC, then paid out through licensed local rails, with a
            receipt for whoever sent it.
          </SectionHeading>
          <Pill variant="dark" disabled={!ready} onClick={login}>
            Get started
          </Pill>
          <div id="proof" className="mt-6 w-full scroll-mt-10">
            <BrowserMockup />
          </div>
        </div>
      </section>

      {/* 6. How it works heading */}
      <section id="how-it-works" className="scroll-mt-10 px-6 pt-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading
            eyebrow={<AmberEyebrow>How Hulli works</AmberEyebrow>}
            lines={["Four steps from", "stablecoin to cash"]}
          >
            One of them works today. The rest say plainly that they are still
            being built, because pretending otherwise would be worse.
          </SectionHeading>
        </div>
      </section>

      {/* 7. Fanned step cards over a black summary card */}
      <section className="px-6 pb-8 pt-16">
        <div className="relative mx-auto flex max-w-[900px] flex-col items-center">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-center sm:gap-0">
            {STEPS.map((step, i) => (
              <div
                key={step.n}
                className={`w-full max-w-[280px] rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:w-[260px] ${
                  i === 0
                    ? "sm:-mr-5 sm:rotate-[-6deg]"
                    : i === 1
                      ? "sm:z-10 sm:-mt-4"
                      : "sm:-ml-5 sm:rotate-[6deg]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <p className="text-[15px] font-semibold text-ink">
                    {step.title}
                  </p>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      step.status === "live"
                        ? "bg-primary text-white"
                        : "bg-chrome text-muted"
                    }`}
                  >
                    {step.status}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-body">
                  {step.body}
                </p>
                <p className="mt-4 text-right text-[30px] font-semibold leading-none text-black/10">
                  {step.n}
                </p>
              </div>
            ))}
          </div>

          <div className="relative z-20 -mt-6 w-full max-w-[460px] overflow-hidden rounded-[22px] bg-black p-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
            <p className="text-[15px] font-semibold">Proof of delivery</p>
            <p className="mt-0.5 text-[13px] text-white/60">
              The fourth step, and the reason senders trust it
            </p>
            <div className="mt-10 flex items-end justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-[40px] font-semibold leading-none">
                  04
                </span>
                <span className="text-[14px] text-white/60">
                  selective, not surveillance
                </span>
              </div>
              <span className="h-12 w-12 rounded-full bg-primary shadow-[0_0_30px_rgba(247,185,107,0.8)]" />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Fact cards */}
      <section className="px-6 pb-24 pt-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-3">
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="rounded-[20px] border border-card-border bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-kicker">
                {fact.label}
              </p>
              <p className="mt-6 text-[56px] font-semibold leading-none tracking-tight text-ink">
                {fact.value}
              </p>
              <p className="mt-2 text-[15px] text-ink">{fact.lead}</p>
              <p className="mt-5 text-[14px] leading-relaxed text-body">
                {fact.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Full-bleed banner with the amber pill */}
      <section className="relative">
        <div className="relative h-[360px] w-full sm:h-[460px]">
          <Image
            src="/images/hero-temple-sky.png"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <span className="rounded-full bg-primary px-10 py-6 text-center font-serif text-[26px] font-normal leading-tight text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:px-14 sm:text-[44px]">
              Turn stablecoin into spendable money
            </span>
          </div>
        </div>
        {/* 10. Amber wordmark band */}
        <div className="bg-primary px-6 py-7">
          <div className="mx-auto max-w-[1200px]">
            <Wordmarks tone="amber" />
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="mt-24 bg-black text-white">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
            <span className="font-serif text-[28px] font-medium">Hulli</span>

            <a
              href={REPO}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-xl bg-sky p-7"
            >
              <Image
                src="/images/hero-temple-sky.png"
                alt=""
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-transparent" />
              <div className="relative max-w-[460px]">
                <p className="font-serif text-[26px] leading-tight text-white drop-shadow-sm">
                  Follow the build.
                  <br />
                  Hulli is public, commit by commit
                </p>
                <div className="mt-6 flex max-w-sm items-stretch">
                  <span className="flex h-[52px] flex-1 items-center rounded-l-[4px] bg-white px-4 text-[15px] text-body">
                    github.com/solutiono1/Hulli
                  </span>
                  <span className="flex h-[52px] w-[52px] items-center justify-center rounded-r-[4px] bg-black text-white transition-colors group-hover:bg-[#2D2D2D]">
                    <ArrowRight />
                  </span>
                </div>
              </div>
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((col, i) => (
              <div
                key={col.title}
                className={`flex flex-col gap-3 ${
                  i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""
                }`}
              >
                <p className="text-[15px] font-semibold text-white">
                  {col.title}
                </p>
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="text-[14px] text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <span>Hulli 2026.</span>
            <a
              href={REPO}
              target="_blank"
              rel="noreferrer"
              aria-label="Hulli on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#F5EEDD]"
            >
              <svg
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
