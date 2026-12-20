"use client";

import PageGate from "@/components/app/PageGate";
import { Card, SoonBadge } from "@/components/app/ui";

function CodeBlock({ children }) {
  return (
    <pre className="mt-3 overflow-x-auto rounded-xl bg-ink px-4 py-3 text-[12px] leading-relaxed text-white/90">
      <code>{children}</code>
    </pre>
  );
}

function Endpoint({ method, path, summary, request, response }) {
  return (
    <div className="border-t border-hairline py-6 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-md bg-chrome px-2 py-1 font-mono text-[11px] font-semibold text-kicker">
          {method}
        </span>
        <code className="text-[14px] text-ink">{path}</code>
      </div>
      <p className="mt-2 text-[13px] text-body">{summary}</p>
      {request ? (
        <>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
            Request
          </p>
          <CodeBlock>{request}</CodeBlock>
        </>
      ) : null}
      {response ? (
        <>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
            Response
          </p>
          <CodeBlock>{response}</CodeBlock>
        </>
      ) : null}
    </div>
  );
}

export default function DocsPage() {
  return (
    <PageGate
      title="Docs"
      subtitle="The interface Hulli is built toward. Not a running API yet."
    >
      <Card className="mt-6 border-primary-tint bg-primary-tint/25">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="max-w-xl text-sm text-body">
            Every action below already happens for real, just not through an
            HTTP API: a send is a real ERC-20 transfer on Base, a balance is a
            real chain read, a receipt is a real transaction decoded off the
            chain. This page documents the shape those actions will take once
            they are exposed as endpoints, so an integrator can start
            designing against it today.
          </p>
          <SoonBadge />
        </div>
      </Card>

      <Card className="mt-6">
        <p className="text-[15px] font-semibold text-ink">REST reference</p>
        <p className="mt-1 text-sm text-body">
          Base URL (planned): <code>https://api.hulli.app/v1</code>,
          authenticated with a key from{" "}
          <span className="text-ink">API keys</span> in the header{" "}
          <code>Authorization: Bearer hulli_test_...</code>.
        </p>

        <div className="mt-6">
          <Endpoint
            method="POST"
            path="/transfers"
            summary="Send USDC on Base to an address, the same transfer /send already performs through your embedded wallet."
            request={`{
  "to": "0x9F2e...A31c",
  "amount": "25.00",
  "memo": "December rent"
}`}
            response={`{
  "hash": "0x7c1e...9b02",
  "status": "confirmed",
  "receiptUrl": "https://hulli.app/receipt/0x7c1e...9b02"
}`}
          />
          <Endpoint
            method="GET"
            path="/balance"
            summary="The same live USDC balance and growth figures shown on the dashboard, read directly from the chain."
            response={`{
  "usdc": "248.60",
  "growth": "5.12",
  "wallet": "0x228C...F759"
}`}
          />
          <Endpoint
            method="GET"
            path="/receipts/:hash"
            summary="Look up a transfer by hash, the same data /proof decodes from the chain today."
            response={`{
  "hash": "0x7c1e...9b02",
  "from": "0x228C...F759",
  "to": "0x9F2e...A31c",
  "amount": "25.00",
  "blockTimestamp": "2026-12-20T14:02:11Z",
  "explorerUrl": "https://sepolia.basescan.org/tx/0x7c1e...9b02"
}`}
          />
        </div>
      </Card>

      <Card className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[15px] font-semibold text-ink">
            SDK and MCP server
          </p>
          <SoonBadge />
        </div>
        <p className="mt-2 text-sm text-body">
          A thin TypeScript SDK wrapping these endpoints, and an MCP server
          exposing the same three actions as tools, so an agent can send
          money, check a balance or verify a receipt without touching HTTP
          directly. Both will ship once the REST API above is live, so the
          surface does not change twice.
        </p>
      </Card>
    </PageGate>
  );
}
