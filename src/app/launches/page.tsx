"use client";
import { useState } from "react";
import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

type Tab = "New" | "Trending" | "Near graduation" | "Graduated";

export default function LaunchesPage() {
  const [tab, setTab] = useState<Tab>("Trending");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"volume" | "holders" | "change">("volume");
  let list = [...DEMO_TOKENS];
  if (tab === "New") list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (tab === "Trending") list.sort((a, b) => b.trades24h - a.trades24h);
  if (tab === "Near graduation") list = list.filter((t) => t.curveProgress >= 0.5 && t.status !== "Graduated").sort((a, b) => b.curveProgress - a.curveProgress);
  if (tab === "Graduated") list = list.filter((t) => t.status === "Graduated");
  if (sort === "volume") list.sort((a, b) => b.volume24hWeth - a.volume24hWeth);
  if (sort === "holders") list.sort((a, b) => b.holders - a.holders);
  if (sort === "change") list.sort((a, b) => b.change24h - a.change24h);
  const filtered = list.filter((t) => (t.name + t.symbol + t.address).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader title="Explore launches" subtitle="Search, filter and sort the DEMO launch feed. Every row opens its own token detail page." />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
        {(["New", "Trending", "Near graduation", "Graduated"] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid " + (tab === t ? "#6d28d9" : "#d1d5db"), background: tab === t ? "#ede9fe" : "#fff", cursor: "pointer" }}>{t}</button>
        ))}
        <select value={sort} onChange={(e) => setSort(e.target.value as never)} style={{ marginLeft: "auto", padding: "8px 12px", borderRadius: 8, border: "1px solid #d1d5db" }}>
          <option value="volume">Sort: volume</option>
          <option value="holders">Sort: holders</option>
          <option value="change">Sort: 24h change</option>
        </select>
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search token / name / address…" style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 8, marginBottom: 12 }} />
      {filtered.length === 0 ? <p style={{ color: "#6b7280" }}>No launches in this view.</p> : filtered.map((t) => <TokenRow key={t.address} token={t} />)}
      <p style={{ fontSize: 12, color: "#6b7280" }}>Metrics are DEMO sample data with declared units; no missing-data zeros are shown as real values.</p>
    </>
  );
}
