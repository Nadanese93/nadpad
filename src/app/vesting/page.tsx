import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function VestingPage() {
  return (
    <>
      <PageHeader title="Vesting & releases" subtitle="Locked allocations and their claim schedules (DEMO)." />
      <Card title={`Releases (${DEMO_RELEASES.length})`}>
        <table><thead><tr><th>Token</th><th>Recipient</th><th>Amount</th><th>Cliff</th><th>Periods</th><th>Claimed</th><th>Status</th></tr></thead>
        <tbody>{DEMO_RELEASES.map((r) => (
          <tr key={r.lock}><td>{r.token}</td><td>{r.recipient.slice(0, 10)}…</td><td>{r.amount}</td><td>{r.cliff}</td><td>{r.periods}</td><td>{r.claimed}</td><td><Link href={`/vesting/${CHAIN.id}/${r.lock}`}>{r.status}</Link></td></tr>
        ))}</tbody></table>
      </Card>
      <FeeNote />
    </>
  );
}
