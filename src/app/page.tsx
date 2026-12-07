"use client";
import { useState } from "react";
import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { LiveChainCard } from "@/components/live-chain";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function HomePage() {
  const [q, setQ] = useState("");
  const featured = DEMO_TOKENS.find((t) => t.symbol === "MOON")!;
  const filtered = DEMO_TOKENS.filter(
    (t) =>
      t.name.toLowerCase().includes(q.toLowerCase()) ||
      t.symbol.toLowerCase().includes(q.toLowerCase()) ||
      t.address.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <PageHeader
        title="Discover memecoins on GIWA Sepolia"
        subtitle="NadPad is a testnet launchpad built with the Ammora SDK 0.3.9. Featured, trending and graduating launches — no wallet needed to browse."
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 16 }}>
        <Stat label="Live tokens (DEMO)" value={String(DEMO_MARKET.tokensLive)} sub="sample feed" />
        <Stat label="Graduated (24h)" value={String(DEMO_MARKET.graduated24h)} sub="sample feed" />
        <Stat label="Volume (24h)" value={DEMO_MARKET.volume24hWeth + " WETH"} sub="sample feed" />
        <Stat label="Traders (24h)" value={String(DEMO_MARKET.traders24h)} sub="sample feed" />
      </div>
      <LiveChainCard />
      <Card title="Featured — near graduation">
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <strong>{featured.name} (${featured.symbol})</strong>
            <p style={{ color: "#6b7280", margin: "6px 0" }}>{featured.description}</p>
            <div style={{ fontSize: 13 }}>
              Quote reserve {featured.quoteReserveWeth} / {GRADUATION.targetWeth} {GRADUATION.quoteSymbol} · {featured.holders} holders
            </div>
            <div style={{ marginTop: 8 }}><ProgressBar value={featured.curveProgress} /></div>
          </div>
          <Link href={`/launch/${CHAIN.id}/${featured.address}`} style={{ padding: "10px 18px", background: "#6d28d9", color: "#fff", borderRadius: 8, textDecoration: "none" }}>
            Open token
          </Link>
        </div>
      </Card>
      <ScenarioSelector />
      <Card title="Token feed">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search name, symbol or address…"
          style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 8, marginBottom: 12 }}
        />
        {filtered.length === 0 ? <p style={{ color: "#6b7280" }}>No tokens match “{q}”.</p> : filtered.map((t) => <TokenRow key={t.address} token={t} />)}
      </Card>
      <FeeNote />
    </>
  );
}
