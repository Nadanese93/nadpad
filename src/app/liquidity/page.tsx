import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function LiquidityPage() {
  return (
    <>
      <PageHeader title="Liquidity" subtitle="ALMM bin positions and ARL range positions (DEMO)." />
      <Card title={`Positions (${DEMO_POSITIONS.length})`}>
        <table><thead><tr><th>Model</th><th>Token</th><th>Range</th><th>Liquidity</th><th>Fees claimable</th><th>Status</th></tr></thead>
        <tbody>{DEMO_POSITIONS.map((p) => (
          <tr key={p.key}><td>{p.model}</td><td>{p.token}</td><td>{p.range}</td><td>{p.liquidityWeth} WETH</td><td>{p.feesClaimableWeth} WETH</td><td><Link href={`/liquidity/${CHAIN.id}/${p.model.toLowerCase()}/${p.key}`}>{p.status}</Link></td></tr>
        ))}</tbody></table>
      </Card>
      <Card title="Add liquidity (DEMO)">
        <p style={{ fontSize: 14, color: "#6b7280" }}>Adding or removing liquidity needs a connected wallet and a live quote in GIWA mode. In DEMO mode the position list above is a labeled sample.</p>
        <Link href="/earn">See earn programs →</Link>
      </Card>
    </>
  );
}
