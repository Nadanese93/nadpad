import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function PortfolioPage() {
  return (
    <>
      <PageHeader title="My portfolio" subtitle="Holdings, LP positions, claimable fees and releases for the DEMO preview account." />
      <WalletNotice />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 16 }}>
        <Stat label="Holdings value (DEMO)" value="0.00099 WETH" sub="2 tokens" />
        <Stat label="Claimable fees" value={DEMO_REVENUE.claimableWeth + " WETH"} sub="AFS fee vault (DEMO)" />
        <Stat label="LP positions" value={String(DEMO_POSITIONS.length)} sub="ALMM + ARL" />
        <Stat label="Releases" value={String(DEMO_RELEASES.length)} sub="vesting locks" />
      </div>
      <Card title="Token holdings (DEMO)">
        <table><thead><tr><th>Token</th><th>Balance</th><th>Value</th><th></th></tr></thead>
        <tbody>
          <tr><td>LAUT</td><td>28,500,565.08</td><td>0.000494631 WETH</td><td><Link href={`/launch/${CHAIN.id}/0xB34A55487aB6cF820E82a538678A8bce3D309D79`}>Trade →</Link></td></tr>
          <tr><td>TIGER</td><td>5,000,000</td><td>0.000445 WETH</td><td><Link href={`/launch/${CHAIN.id}/0xDeAd000000000000000000000000000000000009`}>Trade →</Link></td></tr>
        </tbody></table>
        <p style={{ fontSize: 12, color: "#6b7280" }}>P&L is shown only with a reconciled cost basis; DEMO holdings carry sample cost basis only.</p>
      </Card>
      <Card title="LP positions">
        <table><thead><tr><th>Model</th><th>Token</th><th>Range</th><th>Liquidity</th><th>Fees claimable</th></tr></thead>
        <tbody>{DEMO_POSITIONS.map((p) => (
          <tr key={p.key}><td>{p.model}</td><td>{p.token}</td><td>{p.range}</td><td>{p.liquidityWeth} WETH</td><td>{p.feesClaimableWeth} WETH</td></tr>
        ))}</tbody></table>
      </Card>
      <Card title="Releases">
        <table><thead><tr><th>Token</th><th>Amount</th><th>Status</th><th></th></tr></thead>
        <tbody>{DEMO_RELEASES.map((r) => (
          <tr key={r.lock}><td>{r.token}</td><td>{r.amount}</td><td>{r.status}</td><td><Link href={`/vesting/${CHAIN.id}/${r.lock}`}>Open →</Link></td></tr>
        ))}</tbody></table>
      </Card>
    </>
  );
}
