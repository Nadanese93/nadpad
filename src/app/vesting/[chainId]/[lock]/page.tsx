import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";
import { ClaimButton } from "@/components/ui";

// Static export: one page per DEMO vesting lock.
export async function generateStaticParams() {
  return DEMO_RELEASES.map((r) => ({ chainId: String(CHAIN.id), lock: r.lock }));
}

export default async function VestingLockPage({ params }: { params: Promise<{ chainId: string; lock: string }> }) {
  const { chainId, lock } = await params;
  const rel = DEMO_RELEASES.find((r) => r.lock.toLowerCase() === lock.toLowerCase());
  if (!rel) {
    return (<><PageHeader title="Release lock not found" subtitle={`No DEMO release matches ${lock} on chain ${chainId}.`} /><Link href="/vesting">← Vesting</Link></>);
  }
  return (
    <>
      <PageHeader title={`Release — ${rel.token}`} subtitle={`Lock ${rel.lock} on chain ${chainId}.`} />
      <Card title="Lock details">
        <table><tbody>
          <tr><td>Recipient</td><td>{rel.recipient}</td></tr>
          <tr><td>Amount</td><td>{rel.amount}</td></tr>
          <tr><td>Cliff</td><td>{rel.cliff}</td></tr>
          <tr><td>Schedule</td><td>{rel.periods}</td></tr>
          <tr><td>Claimed</td><td>{rel.claimed}</td></tr>
          <tr><td>Status</td><td>{rel.status}</td></tr>
        </tbody></table>
        <ClaimButton label="Review claim (DEMO)" doneText="DEMO claim reviewed. No tokens were released — a real claim needs the recipient wallet in GIWA mode." />
      </Card>
    </>
  );
}
