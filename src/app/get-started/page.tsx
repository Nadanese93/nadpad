import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

export default function GetStartedPage() {
  return (
    <>
      <PageHeader title="Get started with NadPad" subtitle="Three paths: browse, create, or operate. Everything below works in DEMO mode without a wallet." />
      <Card title="1. Browse launches">
        <p>Open <Link href="/launches">Explore launches</Link>, pick a token, read its curve progress and research tabs, and try the DEMO trade panel — quotes use the real SDK math on the reviewed curve, and nothing is broadcast.</p>
      </Card>
      <Card title="2. Create a token">
        <p>Open <Link href="/create">Create</Link>: fill in details, accept the reviewed 6.5 WETH graduation policy, set allocations, and run the offline SDK validation. Live creation needs a connected wallet and an approved Config — Config #6 is blocked.</p>
      </Card>
      <Card title="3. Manage, earn and operate">
        <p>Track holdings in <Link href="/portfolio">Portfolio</Link>, claim creator fees in <Link href="/revenue">Revenue</Link>, manage vesting in <Link href="/vesting">Vesting</Link>, and review the operator workspace in <Link href="/operator">Operator</Link> (DEMO preview only).</p>
      </Card>
      <Card title="What DEMO mode can and cannot do">
        <p style={{ fontSize: 14 }}>DEMO runs on labeled sample data: browsing, search, filters, the trade quote simulator, the creation wizard with offline validation, and settings persistence all work. Real trading, creation, claims and deployment need GIWA mode with a connected wallet — that is a later, explicit step.</p>
      </Card>
    </>
  );
}
