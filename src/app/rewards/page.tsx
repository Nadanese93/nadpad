import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";

export default function RewardsPage() {
  return (
    <>
      <PageHeader title="Rewards" subtitle="Points and rewards configuration for NadPad (DEMO). No live rewards program is configured in this build." />
      <Card title="Your rewards (DEMO preview)">
        <table><tbody>
          <tr><td>Ammora Points (AP)</td><td>750 AP (from the Ammora Season 2 program, verified 30 Nov 2026)</td></tr>
          <tr><td>Rank</td><td>#17,426 (Season 2 leaderboard, DEMO snapshot)</td></tr>
          <tr><td>Weekly mission</td><td>Share your Ammora experience on X — +300 AP, active 7 Dec 2026, credits Mon 14 Dec 00:00 UTC</td></tr>
          <tr><td>Builder mission</td><td>This NadPad build — submit for review after hosting + deploy (later step)</td></tr>
        </tbody></table>
        <p style={{ fontSize: 13, color: "#6b7280" }}>Rewards shown here are informational. NadPad has no points of its own; Ammora Points live in the Ammora Season 2 program at ammora.org/waitlist.</p>
      </Card>
      <Card title="How rewards work">
        <p style={{ fontSize: 14 }}>Daily missions (check-in, swaps, staking) and the weekly X post earn AP. The Season 2 pool is 20M $tAMM (SBT); $tAMM converts to $AMM after mainnet — conversion is planned, with no announced date or ratio.</p>
      </Card>
    </>
  );
}
