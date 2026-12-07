import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

// Static export: one page per DEMO token creator.
export async function generateStaticParams() {
  return [...new Set(DEMO_TOKENS.map((t) => t.creator))].map((address) => ({ chainId: String(CHAIN.id), address }));
}

export default async function ProfilePage({ params }: { params: Promise<{ chainId: string; address: string }> }) {
  const { chainId, address } = await params;
  const launches = DEMO_TOKENS.filter((t) => t.creator.toLowerCase() === address.toLowerCase());
  return (
    <>
      <PageHeader title={`Creator ${address.slice(0, 6)}…${address.slice(-4)}`} subtitle={`Public profile on chain ${chainId}. Created launches and public chain activity only — no private drafts or admin data.`} />
      <Card title={`Launches by this creator (${launches.length})`}>
        {launches.length === 0 ? (
          <p style={{ color: "#6b7280" }}>No launches by this address in the DEMO feed.</p>
        ) : launches.map((t) => <TokenRow key={t.address} token={t} />)}
      </Card>
      <Card title="Public activity (DEMO)">
        <table><thead><tr><th>Time</th><th>Type</th><th>Detail</th></tr></thead>
        <tbody>{DEMO_ACTIVITY.filter((a) => a.type === "Launch").map((a, i) => (
          <tr key={i}><td>{a.time}</td><td>{a.type}</td><td>{a.detail}</td></tr>
        ))}</tbody></table>
      </Card>
    </>
  );
}
