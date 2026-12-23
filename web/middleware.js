import { NextResponse } from "next/server";

/* A strict CSP needs a fresh nonce every request, which is why this is
   middleware rather than a static header in next.config.mjs: a static
   header can't carry a value that changes per request. Next.js picks this
   nonce up automatically for its own hydration scripts once it's on the
   request headers, see app/layout.js.

   Domains below come from two places: Privy's own CSP recipe for
   @privy-io/react-auth with embedded wallets (auth.privy.io, the
   WalletConnect and Coinbase Wallet relays, Privy's RPC proxy, and the
   Cloudflare Turnstile challenge it uses for bot checks), and this app's
   own direct chain reads via wagmi (sepolia.base.org / mainnet.base.org,
   see lib/wagmi.js). The only fetch this app makes itself is same-origin
   (/api/history), already covered by 'self'. */
const PRIVY_FRAME_SOURCES =
  "https://auth.privy.io https://verify.walletconnect.com https://verify.walletconnect.org";

export function middleware(request) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  // style-src deliberately carries no nonce: Privy's SDK renders its login
  // UI with styled-components, which injects <style> tags it has no way to
  // attach our nonce to. A nonce present anywhere in style-src makes
  // browsers ignore 'unsafe-inline' entirely per the CSP spec, which
  // blocked every one of those tags and threw styled-components error #17.
  // Matches Privy's own published CSP recipe, which never uses a style
  // nonce for exactly this reason.
  const csp = `
    default-src 'self';
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com;
    style-src 'self' 'unsafe-inline';
    img-src 'self' data: blob:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    child-src ${PRIVY_FRAME_SOURCES};
    frame-src ${PRIVY_FRAME_SOURCES} https://challenges.cloudflare.com;
    connect-src 'self' https://auth.privy.io https://sepolia.base.org https://mainnet.base.org wss://relay.walletconnect.com wss://relay.walletconnect.org wss://www.walletlink.org https://*.rpc.privy.systems https://explorer-api.walletconnect.com;
    worker-src 'self';
    manifest-src 'self';
    upgrade-insecure-requests;
  `
    .replace(/\s{2,}/g, " ")
    .trim();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  // frame-ancestors above is the modern equivalent, but X-Frame-Options is
  // what Privy's own production checklist asks for by name, and covers
  // older browsers that don't read frame-ancestors.
  response.headers.set("X-Frame-Options", "DENY");
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
