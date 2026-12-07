// NadPad shared UI — server components unless marked "use client".
// Clean light interface, graphite text, restrained violet accent.
"use client";

import Link from "next/link";
import { useState } from "react";
import { BRAND, CHAIN, FEES, GRADUATION } from "@/config";
import type { DemoToken } from "@/lib/demo";
import { demoBuyQuote, formatTokens, formatWeth } from "@/lib/sdk";

export function DemoBanner() {
  return (
    <div
      style={{
        background: "#fef3c7",
        color: "#92400e",
        padding: "8px 16px",
        fontSize: 13,
        textAlign: "center",
        borderBottom: "1px solid #fde68a",
      }}
    >
      DEMO MODE — clearly labeled sample data. No wallet connected, no real
      transactions. Live GIWA mode requires a connected wallet and is a later,
      explicit step.
    </div>
  );
}

export function Nav() {
  const links: Array<[string, string]> = [
    ["Discover", "/"],
    ["Launches", "/launches"],
    ["Watchlist", "/watchlist"],
    ["Create", "/create"],
    ["Portfolio", "/portfolio"],
    ["Creator", "/creator"],
    ["Revenue", "/revenue"],
    ["Vesting", "/vesting"],
    ["Liquidity", "/liquidity"],
    ["Earn", "/earn"],
    ["Rewards", "/rewards"],
    ["Terminal", "/terminal"],
    ["Operator", "/operator"],
    ["Get started", "/get-started"],
    ["Help", "/help"],
  ];
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "12px 20px",
        borderBottom: `1px solid #e5e7eb`,
        background: "#fff",
        flexWrap: "wrap",
      }}
    >
      <Link
        href="/"
        style={{
          fontWeight: 800,
          fontSize: 20,
          color: BRAND.accent,
          textDecoration: "none",
        }}
      >
        {BRAND.name}
      </Link>
      <span style={{ fontSize: 12, color: "#6b7280" }}>
        {BRAND.tagline} · {CHAIN.name} ({CHAIN.id}) · SDK{" "}
        {`0.3.9`}
      </span>
      <nav
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          marginLeft: "auto",
        }}
      >
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            style={{ color: BRAND.text, textDecoration: "none", fontSize: 14 }}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h1 style={{ fontSize: 28, margin: "0 0 6px" }}>{title}</h1>
      {subtitle ? (
        <p style={{ color: "#6b7280", margin: 0 }}>{subtitle}</p>
      ) : null}
    </div>
  );
}

export function Card({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
      }}
    >
      {title ? (
        <h2 style={{ fontSize: 17, margin: "0 0 10px" }}>{title}</h2>
      ) : null}
      {children}
    </section>
  );
}

export function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 14,
      }}
    >
      <div style={{ fontSize: 12, color: "#6b7280" }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700 }}>{value}</div>
      {sub ? <div style={{ fontSize: 12, color: "#6b7280" }}>{sub}</div> : null}
    </div>
  );
}

export function ProgressBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, Math.round(value * 100)));
  return (
    <div
      style={{
        height: 8,
        background: "#e5e7eb",
        borderRadius: 999,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: BRAND.accent,
        }}
      />
    </div>
  );
}

export function shortAddr(addr: string) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

export function TokenRow({ token }: { token: DemoToken }) {
  const changeColor = token.change24h >= 0 ? "#15803d" : "#b91c1c";
  return (
    <Link
      href={`/launch/${CHAIN.id}/${token.address}`}
      style={{ textDecoration: "none", color: BRAND.text }}
    >
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: "12px 16px",
          marginBottom: 10,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "#ede9fe",
            color: BRAND.accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          {token.symbol.slice(0, 2)}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700 }}>
            {token.name} <span style={{ color: "#6b7280" }}>${token.symbol}</span>
          </div>
          <div style={{ fontSize: 12, color: "#6b7280" }}>
            {token.holders} holders · {token.trades24h} trades (24h) ·{" "}
            {token.status}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 700 }}>
            {token.marketCapWeth.toFixed(4)} WETH mcap
          </div>
          <div style={{ fontSize: 12, color: changeColor }}>
            {token.change24h >= 0 ? "+" : ""}
            {token.change24h}% (24h)
          </div>
        </div>
      </div>
    </Link>
  );
}

export function ScenarioSelector() {
  const [role, setRole] = useState("Visitor");
  const roles = ["Visitor", "Holder", "Creator", "Release recipient", "Operator"];
  const notes: Record<string, string> = {
    Visitor: "Browsing the public discovery feed. No wallet, no account.",
    Holder: "Preview as a holder of LAUT (28,500,565 LAUT in this demo).",
    Creator: "Preview as the creator of LAUT and TIGER.",
    "Release recipient": "Preview as a vesting release recipient (MOON lock).",
    Operator: "Preview of the operator workspace. Fictional role — grants no live authority.",
  };
  return (
    <Card title="Preview scenario selector (DEMO only)">
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {roles.map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            style={{
              padding: "8px 14px",
              borderRadius: 999,
              border: `1px solid ${role === r ? BRAND.accent : "#d1d5db"}`,
              background: role === r ? "#ede9fe" : "#fff",
              color: BRAND.text,
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            {r}
          </button>
        ))}
      </div>
      <p style={{ color: "#6b7280", fontSize: 13, margin: "10px 0 0" }}>
        {notes[role]} This is a visual preview, not a real wallet login.
      </p>
    </Card>
  );
}

export function WalletNotice() {
  return (
    <div
      style={{
        background: "#eff6ff",
        border: "1px solid #bfdbfe",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        fontSize: 14,
      }}
    >
      <strong>Wallet not connected (DEMO mode).</strong> Live trading, creation
      and claims on {CHAIN.name} require a connected wallet and are a later,
      explicit step. Nothing on this page broadcasts a transaction.
    </div>
  );
}

// DEMO trade panel: real @ammora-protocol/math quotes on the reviewed
// NadPad curve. Simulated locally — no transaction is prepared or sent.
export function TradePanel({ token }: { token: DemoToken }) {
  const [amount, setAmount] = useState("0.01");
  const [side, setSide] = useState<"Buy" | "Sell">("Buy");
  const [done, setDone] = useState<string | null>(null);
  let quote: { out: string; price: string } | null = null;
  let quoteError: string | null = null;
  try {
    const wei = BigInt(Math.round(parseFloat(amount || "0") * 1e18));
    if (wei > 0n) {
      const q = demoBuyQuote(wei);
      quote = {
        out: `${formatTokens(q.amountOutRaw)} ${token.symbol}`,
        price: `next sqrt price ${q.nextSqrtPrice.toString().slice(0, 12)}… (Q64)`,
      };
    }
  } catch {
    quoteError = "Enter a valid WETH amount.";
  }
  return (
    <Card title={`Trade ${token.symbol} (DEMO)`}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {(["Buy", "Sell"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSide(s)}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              border: `1px solid ${side === s ? BRAND.accent : "#d1d5db"}`,
              background: side === s ? "#ede9fe" : "#fff",
              color: BRAND.text,
              cursor: "pointer",
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <label style={{ fontSize: 13, color: "#6b7280" }}>
        Amount (WETH)
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          inputMode="decimal"
          style={{
            display: "block",
            width: "100%",
            marginTop: 4,
            padding: "10px 12px",
            border: "1px solid #d1d5db",
            borderRadius: 8,
            fontSize: 16,
          }}
        />
      </label>
      <div style={{ marginTop: 12, fontSize: 14 }}>
        {quoteError ? (
          <span style={{ color: "#b91c1c" }}>{quoteError}</span>
        ) : quote ? (
          <>
            <div>
              You receive (DEMO quote, SDK math): <strong>{quote.out}</strong>
            </div>
            <div style={{ color: "#6b7280", fontSize: 12 }}>{quote.price}</div>
            <div style={{ color: "#6b7280", fontSize: 12 }}>
              Fee: {FEES.tradeFeeBps / 100}% per trade · Creator share{" "}
              {FEES.creatorFeeShareBps / 100}% of fees
            </div>
          </>
        ) : (
          <span style={{ color: "#6b7280" }}>Enter an amount to quote.</span>
        )}
      </div>
      <button
        onClick={() =>
          setDone(
            side === "Buy"
              ? `DEMO ${side} reviewed: ${amount} WETH → ${quote?.out ?? "—"}. No transaction was broadcast. Connect a wallet in GIWA mode to trade for real.`
              : `DEMO ${side} reviewed: ${amount} WETH worth of ${token.symbol}. No transaction was broadcast.`,
          )
        }
        style={{
          marginTop: 14,
          width: "100%",
          padding: "12px",
          borderRadius: 8,
          border: "none",
          background: BRAND.accent,
          color: "#fff",
          fontSize: 16,
          cursor: "pointer",
        }}
      >
        Review {side} (DEMO — no broadcast)
      </button>
      {done ? (
        <p style={{ fontSize: 13, color: "#065f46", marginTop: 10 }}>{done}</p>
      ) : null}
    </Card>
  );
}

export function ClaimButton({
  label,
  doneText,
}: {
  label: string;
  doneText: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <>
      <button
        onClick={() => setDone(true)}
        style={{
          marginTop: 12,
          padding: "10px 18px",
          background: BRAND.accent,
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        {label}
      </button>
      {done ? (
        <p style={{ fontSize: 13, color: "#065f46", marginTop: 10 }}>{doneText}</p>
      ) : null}
    </>
  );
}

export function FeeNote() {
  return (
    <p style={{ fontSize: 12, color: "#6b7280" }}>
      Amounts shown are DEMO sample data. Live values are read from GIWA
      Sepolia contracts in GIWA mode. Graduation target:{" "}
      {GRADUATION.targetWeth} {GRADUATION.quoteSymbol} net quote reserve.
      Config #6 is blocked for new launches.
    </p>
  );
}

export { formatWeth };
