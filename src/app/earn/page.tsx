import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function EarnPage() {
  return (
    <>
      <PageHeader title="Earn programs" subtitle="Supported earn modules on GIWA Sepolia (DEMO list). Availability is checked per module; unavailable modules show their reason." />
      <Card title={`Programs (${DEMO_EARN_MODULES.length})`}>
        <table><thead><tr><th>Program</th><th>Module</th><th>APY</th><th>Status</th></tr></thead>
        <tbody>{DEMO_EARN_MODULES.map((m) => (
          <tr key={m.module}><td>{m.name}</td><td>{m.module}</td><td>{m.apy}</td><td><Link href={`/earn/${m.module}/${m.chainId}/${m.contract}`}>{m.status}</Link></td></tr>
        ))}</tbody></table>
      </Card>
      <p style={{ fontSize: 12, color: "#6b7280" }}>APY figures are DEMO samples, not live rates. Exiting an enabled program is a live action in GIWA mode.</p>
    </>
  );
}
