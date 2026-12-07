import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

// Static export: one page per DEMO liquidity position.
export async function generateStaticParams() {
  return DEMO_POSITIONS.map((p) => ({ chainId: String(CHAIN.id), model: p.model, positionKey: p.key }));
}

export default async function LiquidityPositionPage({ params }: { params: Promise<{ chainId: string; model: string; positionKey: string }> }) {
  const { chainId, model, positionKey } = await params;
  const pos = DEMO_POSITIONS.find((p) => p.key === positionKey);
  if (!pos) {
    return (<><PageHeader title="Position not found" subtitle={`No DEMO position matches ${positionKey} on chain ${chainId}.`} /><Link href="/liquidity">← Liquidity</Link></>);
  }
  return (
    <>
      <PageHeader title={`${pos.model} position — ${pos.token}`} subtitle={`Model ${model} · key ${positionKey} · chain ${chainId}.`} />
      <Card title="Position details">
        <table><tbody>
          <tr><td>Range</td><td>{pos.range}</td></tr>
          <tr><td>Liquidity</td><td>{pos.liquidityWeth} WETH</td></tr>
          <tr><td>Fees claimable</td><td>{pos.feesClaimableWeth} WETH</td></tr>
          <tr><td>Status</td><td>{pos.status}</td></tr>
        </tbody></table>
        <p style={{ fontSize: 13, color: "#6b7280" }}>Add, remove, claim fees and close are live actions in GIWA mode with a connected wallet. In DEMO mode they are shown as unavailable with this explanation.</p>
      </Card>
    </>
  );
}
