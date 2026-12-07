"use client";
import { useState } from "react";
import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function ActivityPage() {
  const [type, setType] = useState("All");
  const list = DEMO_ACTIVITY.filter((a) => type === "All" || a.type === type);
  return (
    <>
      <PageHeader title="Activity and updates" subtitle="Own trades, launches, liquidity, claims and pending actions (DEMO journal). Historical coverage is labeled; local-only entries are marked." />
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
        {["All", "Trade", "Launch", "Claim"].map((t) => (
          <button key={t} onClick={() => setType(t)} style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid " + (type === t ? "#6d28d9" : "#d1d5db"), background: type === t ? "#ede9fe" : "#fff", cursor: "pointer" }}>{t}</button>
        ))}
        <span style={{ marginLeft: "auto", fontSize: 13, color: "#6b7280" }}>Export: CSV download is available in GIWA mode with a connected account.</span>
      </div>
      <Card title={`Activity (${list.length})`}>
        <table><thead><tr><th>Time</th><th>Type</th><th>Token</th><th>Detail</th><th>Status</th></tr></thead>
        <tbody>{list.map((a, i) => (
          <tr key={i}><td>{a.time}</td><td>{a.type}</td><td>{a.token}</td><td>{a.detail}</td><td>{a.status}</td></tr>
        ))}</tbody></table>
      </Card>
    </>
  );
}
