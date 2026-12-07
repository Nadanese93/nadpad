import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

// Static export: the DEMO creation result only.
export async function generateStaticParams() {
  return [{ chainId: String(CHAIN.id), hash: "demo" }];
}

export default async function CreateResultPage({ params }: { params: Promise<{ chainId: string; hash: string }> }) {
  const { chainId, hash } = await params;
  const isDemo = hash === "demo";
  return (
    <>
      <PageHeader title="Creation result" subtitle={isDemo ? "DEMO result — no transaction was broadcast. This page shows what a real result looks like." : `Result for creation ${hash} on chain ${chainId}.`} />
      <Card title={isDemo ? "DEMO creation — verified (simulated)" : "Creation status"}>
        <table><tbody>
          <tr><td>Token</td><td>NadPad Test ($NADTEST) — DEMO draft</td></tr>
          <tr><td>Chain</td><td>{chainId} (GIWA Sepolia)</td></tr>
          <tr><td>Reference</td><td>{isDemo ? "demo — no on-chain hash" : hash}</td></tr>
          <tr><td>Config</td><td>Reviewed 6.5 WETH policy · Config #6 blocked · SDK validation passed offline</td></tr>
          <tr><td>Status</td><td>{isDemo ? "Simulated success (DEMO)" : "Pending indexing"}</td></tr>
        </tbody></table>
        <p style={{ fontSize: 13, color: "#6b7280" }}>In GIWA mode this page derives the actual token from the creation receipt, links to the token and creator manager, and offers resume-indexing or migration recovery without creating again.</p>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/launches">Browse launches</Link>
          <Link href="/creator">Creator manager</Link>
          <Link href="/create">Create another</Link>
        </div>
      </Card>
    </>
  );
}
