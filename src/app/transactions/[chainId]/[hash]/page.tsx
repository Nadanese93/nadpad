import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

// Static export: one page per DEMO transaction.
export async function generateStaticParams() {
  return DEMO_TRADES.map((t) => ({ chainId: String(CHAIN.id), hash: t.hash }));
}

export default async function TransactionPage({ params }: { params: Promise<{ chainId: string; hash: string }> }) {
  const { chainId, hash } = await params;
  const tx = DEMO_TRADES.find((t) => t.hash.toLowerCase() === hash.toLowerCase());
  if (!tx) {
    return (<><PageHeader title="Transaction not found" subtitle={`No DEMO transaction matches ${hash} on chain ${chainId}. It may not be indexed yet, or the hash is wrong.`} /><Link href="/activity">← Activity</Link></>);
  }
  return (
    <>
      <PageHeader title={`Transaction — ${tx.side} ${tx.token}`} subtitle={`Hash ${tx.hash} · chain ${chainId}.`} />
      <Card title="Receipt (DEMO)">
        <table><tbody>
          <tr><td>Side</td><td>{tx.side}</td></tr>
          <tr><td>Amount</td><td>{tx.amountToken}</td></tr>
          <tr><td>Value</td><td>{tx.amountWeth}</td></tr>
          <tr><td>Trader</td><td>{tx.trader}</td></tr>
          <tr><td>Time</td><td>{tx.time}</td></tr>
          <tr><td>Status</td><td>{tx.status}</td></tr>
        </tbody></table>
        <p style={{ fontSize: 13, color: "#6b7280" }}>In GIWA mode this page reconciles the receipt against current chain state and links to the GIWA Sepolia explorer.</p>
        <a href={`${CHAIN.explorerUrl}/tx/${tx.hash}`} target="_blank" rel="noreferrer">Open in GIWA Sepolia explorer →</a>
      </Card>
    </>
  );
}
