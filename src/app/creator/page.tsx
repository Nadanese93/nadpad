import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function CreatorPage() {
  const mine = DEMO_TOKENS.filter((t) => t.creator === "0x5128fc0eE20227154609f1101e94659DAf0689F6");
  return (
    <>
      <PageHeader title="Creator workspace" subtitle="Manage your launches, fees and releases (DEMO preview as the LAUT/TIGER creator)." />
      <WalletNotice />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 16 }}>
        <Stat label="Your launches" value={String(mine.length)} sub="DEMO" />
        <Stat label="Claimable creator fees" value={DEMO_REVENUE.claimableWeth + " WETH"} sub="DEMO sample" />
        <Stat label="Lifetime fees" value={DEMO_REVENUE.lifetimeWeth + " WETH"} sub="DEMO sample" />
      </div>
      <Card title="Your launches">
        {mine.map((t) => (
          <div key={t.address} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 10 }}>
            <div style={{ flex: 1 }}><TokenRow token={t} /></div>
            <Link href={`/creator/${CHAIN.id}/${t.address}`} style={{ whiteSpace: "nowrap" }}>Manage →</Link>
          </div>
        ))}
      </Card>
      <Card title="Create a new token">
        <p style={{ color: "#6b7280" }}>Start the guided creation flow: details → approved 6.5 WETH policy → allocations → review with offline SDK validation.</p>
        <Link href="/create">Open the creator →</Link>
      </Card>
    </>
  );
}
