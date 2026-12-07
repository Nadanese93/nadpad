import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import Link from "next/link";

const STAGES: Array<[string, string, string]> = [
  ["Discover", "Browse the launch feed and open token research.", "/launches"],
  ["Create", "Launch a token under the reviewed 6.5 WETH policy.", "/create"],
  ["Trade", "Buy and sell on the bonding curve (DEMO quotes).", "/launch/91342/0xB34A55487aB6cF820E82a538678A8bce3D309D79"],
  ["Graduate", "Migrate to the destination pool when the target is reached.", "/creator/91342/0xC10s000000000000000000000000000000000005"],
  ["Manage liquidity", "ALMM bins and ARL ranges, fees and exits.", "/liquidity"],
  ["Receive revenue", "Claim creator and partner fees from the vault.", "/revenue"],
  ["Claim vested tokens", "Releases unlock on their cliff schedule.", "/vesting"],
];

export default function TerminalPage() {
  return (
    <>
      <PageHeader title="Lifecycle terminal" subtitle="The full launchpad journey in one place: discover → create → trade → graduate → manage liquidity → receive revenue → claim vested tokens." />
      {STAGES.map(([title, desc, href], i) => (
        <Card key={title} title={`${i + 1}. ${title}`}>
          <p style={{ fontSize: 14 }}>{desc}</p>
          <Link href={href}>Open →</Link>
        </Card>
      ))}
    </>
  );
}
