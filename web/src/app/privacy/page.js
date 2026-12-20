import Link from "next/link";

export const metadata = {
  title: "Privacy & Cookie Policy - Hulli",
};

export default function Privacy() {
  return (
    <div className="flex flex-1 justify-center bg-background px-6 py-16">
      <div className="w-full max-w-2xl text-[15px] leading-relaxed text-body">
        <h1 className="font-serif text-3xl text-ink">
          Privacy &amp; Cookie Policy
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated 20 December 2026.</p>

        <p className="mt-6">
          Hulli is hackathon-stage software. This page explains, plainly,
          what data exists when you use it and where it actually lives.
          Hulli does not run its own backend database today, so there is
          less of this than a typical app.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">
          1. What we collect, and who actually holds it
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <strong>Sign-in details</strong> (email, phone number, or Google
            account) are handled by{" "}
            <a
              href="https://www.privy.io/privacy-policy"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Privy
            </a>
            , our authentication and embedded-wallet provider. Hulli does not
            see or store your password, and Privy, not Hulli, is the one
            that stores your account details.
          </li>
          <li>
            <strong>Your wallet address and transactions</strong> live on
            Base Sepolia, a public blockchain. Anyone can see a wallet
            address and its transaction history on a block explorer. This is
            how blockchains work, not something Hulli adds.
          </li>
          <li>
            <strong>An optional &quot;what was this for&quot; note</strong>{" "}
            on a proof-of-delivery page is saved only in your browser&apos;s
            local storage, on your device. It is not sent to any Hulli
            server. Clearing your browser data removes it.
          </li>
        </ul>

        <h2 className="mt-8 text-lg font-semibold text-ink">
          2. Cookies and local storage
        </h2>
        <p className="mt-2">
          Privy&apos;s SDK sets some cookies and local storage entries to
          keep you signed in between visits. Hulli itself uses your
          browser&apos;s local storage only for the note described above and
          to remember that you&apos;ve seen the cookie notice. Hulli does not
          use advertising or cross-site tracking cookies.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">
          3. Third parties involved
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Privy - sign-in and embedded wallet creation.</li>
          <li>
            Base / Base Sepolia - the public blockchain your wallet and
            transactions live on.
          </li>
          <li>Circle - issuer of the testnet USDC used in this demo.</li>
          <li>
            Paycrest - a planned off-ramp provider for converting stablecoin
            to local currency. Not yet integrated for real transactions, so
            no transaction data is sent there today.
          </li>
        </ul>

        <h2 className="mt-8 text-lg font-semibold text-ink">
          4. Data deletion
        </h2>
        <p className="mt-2">
          Since Hulli doesn&apos;t hold a database of your personal data, there
          is little for us to delete on request. Your Privy account is
          managed by Privy directly. Blockchain transaction history is public
          and permanent by the nature of a blockchain and cannot be deleted
          by Hulli or anyone else. The on-device note can be removed by
          clearing your browser&apos;s local storage.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">5. Children</h2>
        <p className="mt-2">
          Hulli is not directed at children. You must be of legal age in your
          jurisdiction to use it.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">6. Changes</h2>
        <p className="mt-2">
          This policy may change as the project develops. The date at the top
          reflects the last update.
        </p>

        <h2 className="mt-8 text-lg font-semibold text-ink">7. Contact</h2>
        <p className="mt-2">
          Questions can be raised as an issue on{" "}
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
          See also the <Link href="/terms" className="underline">Terms of Service</Link>.
        </p>
      </div>
    </div>
  );
}
