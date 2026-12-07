import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import Link from "next/link";

const FAQS: Array<[string, string]> = [
  ["Is NadPad on mainnet?", "No. NadPad runs on GIWA Sepolia testnet (chain ID 91342). Testnet only — never use real funds."],
  ["Why is Config #6 blocked?", "Config #6 on the GIWA registry is a known non-graduating policy. The docs quarantine it: it is blocked for new launches even when enabled, and Config #10 is not an automatic replacement."],
  ["What is the 6.5 WETH graduation target?", "The reviewed default: a launch graduates when its curve holds 6.5 WETH of net quote reserve. Reaching the target means ReadyToMigrate; only a completed, reconciled migration creates the graduated pool."],
  ["Do I need a wallet to browse?", "No. DEMO mode works without a wallet. Connecting a wallet is a later, explicit step for live trading, creation and claims."],
  ["Where do creator fees go?", "Trading fees are 1% per trade; the creator receives 50% of trading fees, claimable from the Ammora fee vault (AFS). In DEMO mode the claimable amount shown is sample data."],
  ["What is the Builder mission?", "Build an exchange or launchpad with the Ammora SDK, post it on X, and submit the project website link for review. 100 approved builders enter the $tAMM + SBT reward draw; amounts are announced later."],
];

export default function HelpPage() {
  return (
    <>
      <PageHeader title="Help" subtitle="Frequently asked questions about NadPad (DEMO)." />
      {FAQS.map(([q, a]) => (
        <Card key={q} title={q}><p style={{ fontSize: 14 }}>{a}</p></Card>
      ))}
      <Card title="Still stuck?">
        <p style={{ fontSize: 14 }}>Open the <Link href="/get-started">Get started</Link> guide or the <Link href="/operator">Operator</Link> workspace for capability states and setup actions.</p>
      </Card>
    </>
  );
}
