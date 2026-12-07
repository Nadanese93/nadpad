import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

// Static export: one page per DEMO earn module.
export async function generateStaticParams() {
  return DEMO_EARN_MODULES.map((m) => ({ module: m.module, chainId: String(m.chainId), contract: m.contract }));
}

export default async function EarnModulePage({ params }: { params: Promise<{ module: string; chainId: string; contract: string }> }) {
  const { module, chainId, contract } = await params;
  const mod = DEMO_EARN_MODULES.find((m) => m.module === module);
  if (!mod) {
    return (<><PageHeader title="Earn module not found" subtitle={`No DEMO module matches ${module}.`} /><Link href="/earn">← Earn programs</Link></>);
  }
  return (
    <>
      <PageHeader title={mod.name} subtitle={`Module ${module} · contract ${contract} · chain ${chainId}.`} />
      <Card title="Module details">
        <table><tbody>
          <tr><td>APY</td><td>{mod.apy}</td></tr>
          <tr><td>Status</td><td>{mod.status}</td></tr>
        </tbody></table>
        <p style={{ fontSize: 13, color: "#6b7280" }}>Staking, unstaking and exiting are live actions in GIWA mode with a connected wallet. In DEMO mode this page is a labeled preview.</p>
      </Card>
    </>
  );
}
