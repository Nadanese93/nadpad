import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

// Static export: one page per DEMO token on GIWA Sepolia.
export async function generateStaticParams() {
  return DEMO_TOKENS.map((t) => ({ chainId: String(CHAIN.id), token: t.address }));
}

export default async function CreatorLaunchPage({ params }: { params: Promise<{ chainId: string; token: string }> }) {
  const { chainId, token: addr } = await params;
  const token = getDemoToken(addr);
  if (!token) {
    return (<><PageHeader title="Launch not found" subtitle={`No DEMO token matches ${addr}.`} /><Link href="/creator">← Creator workspace</Link></>);
  }
  return (
    <>
      <PageHeader title={`Manage ${token.name} ($${token.symbol})`} subtitle={`Creator manager for ${token.address} on chain ${chainId}.`} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 16 }}>
        <Stat label="Curve progress" value={Math.round(token.curveProgress * 100) + "%"} sub={`of ${GRADUATION.targetWeth} WETH target`} />
        <Stat label="Quote reserve" value={token.quoteReserveWeth + " WETH"} sub="net quote reserve" />
        <Stat label="Holders" value={String(token.holders)} sub="DEMO sample" />
        <Stat label="Status" value={token.status} sub="graduation state" />
      </div>
      <Card title="Graduation readiness">
        <ProgressBar value={token.curveProgress} />
        <p style={{ fontSize: 13, color: "#6b7280", marginTop: 8 }}>
          {token.status === "Graduated" ? "This token has graduated. Migration is complete and verified." : token.status === "Ready to migrate" ? "Target reached (ReadyToMigrate). The separate migration transaction still needs operator review and a wallet confirmation in GIWA mode." : "Target not reached yet. Trading continues on the curve; migration stays unavailable until the 6.5 WETH net quote reserve is collected."}
        </p>
      </Card>
      <Card title="Fees & revenue">
        <p style={{ fontSize: 14 }}>Trade fee 1% · Creator share 50% of fees · Claimable (DEMO): {DEMO_REVENUE.claimableWeth} WETH. <Link href="/revenue">Open revenue →</Link></p>
      </Card>
      <Card title="Releases & vesting">
        <p style={{ fontSize: 14 }}>Locked allocations and claim schedules for this launch. <Link href="/vesting">Open vesting →</Link></p>
      </Card>
    </>
  );
}
