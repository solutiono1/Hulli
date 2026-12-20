import Link from "next/link";

export const metadata = {
  title: "Terms of Service - Hulli",
};

export default function Terms() {
  return (
    <div className="flex flex-1 justify-center bg-background px-6 py-16">
      <div className="w-full max-w-2xl text-[15px] leading-relaxed text-body">
        <h1 className="font-serif text-3xl text-ink">Terms of Service</h1>
        <p className="mt-2 text-sm text-muted">Last updated 20 December 2026.</p>

        <p className="mt-6">
          Hulli is a student-remittance project built for Zura Hack: Beta
          Edition, a hackathon. It is demo software, not a finished financial
          product. Please read these terms before using it.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">
          1. What Hulli does today
        </h2>
        <p className="mt-2">
          Hulli lets you sign in with an email, phone number, or Google
          account (through Privy) and get a wallet on Base Sepolia, a public
          test network, created for you automatically. From there you can
          send and receive testnet USDC and deposit it into a demo contract
          that simulates balance growth. None of this involves real money.
          Testnet USDC and the demo vault&apos;s balances have no monetary
          value.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">
          2. What Hulli does not do yet
        </h2>
        <p className="mt-2">
          Hulli does not yet convert stablecoin to real local currency in a
          bank account. That part of the product depends on a third-party
          off-ramp provider&apos;s approval process and is not live. Hulli
          does not custody your funds: your wallet is created by Privy, and
          neither Hulli nor its operator holds your private key or your
          money. Hulli does not provide financial, investment, tax, or legal
          advice, and nothing on this site is such advice.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">3. Eligibility</h2>
        <p className="mt-2">
          You must be of legal age in your jurisdiction to use Hulli. If you
          are a student using this as part of a hackathon demo or evaluation,
          that is the intended use.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">
          4. Acceptable use
        </h2>
        <p className="mt-2">
          Don&apos;t use Hulli to break the law, impersonate someone else, or
          try to exploit the demo vault contract beyond its intended testnet
          demo purpose.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">
          5. No warranty, provided as-is
        </h2>
        <p className="mt-2">
          Hulli is hackathon-stage software provided as-is, without
          warranties of any kind. Features may change, break, or be removed
          without notice while this project is actively built.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">6. Changes</h2>
        <p className="mt-2">
          These terms may change as the project develops. The date at the top
          of this page reflects the last update.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">7. Contact</h2>
        <p className="mt-2">
          Questions or concerns can be raised as an issue on{" "}
          <a
            href="https://github.com/solutiono1/Hulli"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            the GitHub repository
          </a>
          .
        </p>

        <p className="mt-10 text-sm">
          See also the <Link href="/privacy" className="underline">Privacy &amp; Cookie Policy</Link>.
        </p>
      </div>
    </div>
  );
}
