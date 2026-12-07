import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function OperatorPage() {
  return (
    <>
      <PageHeader title="Operator workspace" subtitle="DEMO preview. Real operator actions require an authenticated owner session; nothing here grants live authority." />
      <WalletNotice />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 16 }}>
        <Stat label="Pending reviews" value={String(DEMO_OPERATOR.pendingReviews)} sub="builder submissions (DEMO)" />
        <Stat label="Open incidents" value={String(DEMO_OPERATOR.openIncidents)} sub="DEMO" />
        <Stat label="Deployments" value={String(DEMO_OPERATOR.deployments)} sub="GIWA Sepolia (DEMO)" />
        <Stat label="Configs" value={String(DEMO_OPERATOR.configs)} sub="reviewed policies (DEMO)" />
      </div>
      <Card title="Capability states">
        <table><thead><tr><th>Capability</th><th>Status</th><th>Reason</th></tr></thead>
        <tbody>
          <tr><td>Launch (ALC)</td><td>Ready (DEMO)</td><td>SDK 0.3.9 offline validation passes</td></tr>
          <tr><td>Liquidity (ALMM / ARL)</td><td>Ready (DEMO)</td><td>Sample positions listed</td></tr>
          <tr><td>Fee sharing (AFS)</td><td>Ready (DEMO)</td><td>Fee vault read needs GIWA mode</td></tr>
          <tr><td>Live creation</td><td>Blocked</td><td>No connected wallet; operator authorization required</td></tr>
          <tr><td>Config #6 launches</td><td>Blocked</td><td>Quarantined non-graduating policy</td></tr>
        </tbody></table>
      </Card>
      <Card title="Deployment (dry run only)">
        <p style={{ fontSize: 14 }}>Target: not configured. Hosting, database and storage adapters are unresolved in this DEMO build — see SETUP_REQUIRED.md in the project. A real Deploy action runs only from an authenticated owner session after the owner connects a target and approves any paid resources. This preview cannot invoke deployment.</p>
        <p style={{ fontSize: 13, color: "#6b7280" }}>{DEMO_OPERATOR.note}</p>
      </Card>
      <Card title="Reconciliation">
        <p style={{ fontSize: 14 }}>1 open incident (DEMO): a sample curve reports progress 97% with an unreconciled migration budget. Action: review the curve/migration reconciliation before enabling its Graduate action. No incident is hidden or auto-resolved.</p>
      </Card>
    </>
  );
}
