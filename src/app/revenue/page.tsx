"use client";
import { useState } from "react";
import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";

export default function RevenuePage() {
  const [claimed, setClaimed] = useState(false);
  return (
    <>
      <PageHeader title="Revenue" subtitle="Creator and partner fee claims from bonding-curve trades (DEMO preview)." />
      <WalletNotice />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 16 }}>
        <Stat label="Claimable now" value={DEMO_REVENUE.claimableWeth + " WETH"} sub="AFS fee vault (DEMO)" />
        <Stat label="Lifetime" value={DEMO_REVENUE.lifetimeWeth + " WETH"} sub="DEMO sample" />
        <Stat label="Creator share" value="50%" sub="of trading fees" />
      </div>
      <Card title="Claim fees">
        <p style={{ fontSize: 14 }}>{DEMO_REVENUE.note}</p>
        <button onClick={() => setClaimed(true)} style={{ padding: "10px 18px", background: "#6d28d9", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>Review claim (DEMO)</button>
        {claimed ? <p style={{ fontSize: 13, color: "#065f46", marginTop: 10 }}>DEMO claim reviewed: {DEMO_REVENUE.claimableWeth} WETH would be claimed from the fee vault. No transaction was broadcast — a real claim needs a connected wallet in GIWA mode.</p> : null}
      </Card>
      <Card title="Fee history (DEMO)">
        <table><thead><tr><th>Time</th><th>Token</th><th>Amount</th><th>Source</th></tr></thead>
        <tbody>
          <tr><td>2026-11-30 06:21 WIB</td><td>LAUT</td><td>0.00000254 WETH</td><td>Sell fee share</td></tr>
          <tr><td>2026-11-30 06:16 WIB</td><td>LAUT</td><td>0.000005 WETH</td><td>Buy fee share</td></tr>
        </tbody></table>
      </Card>
    </>
  );
}
