import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import { TokenTabs } from "@/components/token-tabs";
import Link from "next/link";

// Static export: one page per DEMO token on GIWA Sepolia.
export async function generateStaticParams() {
  return DEMO_TOKENS.map((t) => ({ chainId: String(CHAIN.id), token: t.address }));
}

function chartPoints(token: { address: string }) {
  let seed = 0;
  for (const c of token.address) seed = (seed * 31 + c.charCodeAt(0)) % 100000;
  const pts: Array<[number, number]> = [];
  let v = 50;
  for (let i = 0; i <= 24; i++) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    v = Math.max(8, Math.min(92, v + ((seed % 21) - 10)));
    pts.push([i * 40, 100 - v]);
  }
  return pts.map(([x, y]) => x + "," + y).join(" ");
}

export default async function TokenPage({
  params,
}: {
  params: Promise<{ chainId: string; token: string }>;
}) {
  const { chainId, token: addr } = await params;
  const token = getDemoToken(addr);
  if (!token) {
    return (
      <>
        <PageHeader title="Token not found" subtitle={`No DEMO token matches ${addr} on chain ${chainId}. The address may be wrong, or the token is not indexed in this demo.`} />
        <Link href="/launches">← Back to launches</Link>
      </>
    );
  }
  const trades = DEMO_TRADES.filter((t) => t.token === token.symbol);
  return (
    <>
      <PageHeader title={`${token.name} ($${token.symbol})`} subtitle={`Chain ${chainId} · ${token.address} · Created ${token.createdAt} by ${token.creator.slice(0, 6)}…${token.creator.slice(-4)}`} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 16 }}>
        <Stat label="Price" value={token.priceWeth + " WETH"} sub="DEMO sample" />
        <Stat label="Market cap" value={token.marketCapWeth + " WETH"} sub="DEMO sample" />
        <Stat label="Holders" value={String(token.holders)} sub="DEMO sample" />
        <Stat label="24h change" value={(token.change24h >= 0 ? "+" : "") + token.change24h + "%"} sub="DEMO sample" />
      </div>
      <Card title="Price chart (DEMO sample series)">
        <svg viewBox="0 0 960 120" style={{ width: "100%", height: 120 }} role="img" aria-label="Sample price chart">
          <polyline points={chartPoints(token)} fill="none" stroke="#6d28d9" strokeWidth="2" />
        </svg>
        <p style={{ fontSize: 12, color: "#6b7280" }}>Sample OHLC summary (DEMO): open 0.0000000152 WETH · high 0.0000000189 · low 0.0000000141 · close {token.priceWeth} WETH. A live chart needs the indexed feed in GIWA mode.</p>
      </Card>
      <Card title="Graduation">
        <div style={{ fontSize: 14, marginBottom: 8 }}>
          Quote reserve {token.quoteReserveWeth} / {GRADUATION.targetWeth} {GRADUATION.quoteSymbol} · Status: <strong>{token.status}</strong>
        </div>
        <ProgressBar value={token.curveProgress} />
        <p style={{ fontSize: 12, color: "#6b7280" }}>Ready to migrate means ready for the separate migration transaction; only a completed, reconciled migration creates the graduated-pool state. Config #6 is blocked for new launches.</p>
      </Card>
      <TradePanel token={token} />
      <Card title="Research">
        <TokenTabs
          trades={(
            <table><thead><tr><th>Time</th><th>Side</th><th>Amount</th><th>WETH</th><th>Status</th></tr></thead>
            <tbody>{trades.length === 0 ? <tr><td colSpan={5} style={{ color: "#6b7280" }}>No trades in this DEMO feed.</td></tr> : trades.map((tr) => (
              <tr key={tr.hash}><td>{tr.time}</td><td>{tr.side}</td><td>{tr.amountToken}</td><td>{tr.amountWeth}</td><td><Link href={`/transactions/${chainId}/${tr.hash}`}>{tr.status}</Link></td></tr>
            ))}</tbody></table>
          )}
          holders={(
            <table><thead><tr><th>Address</th><th>Balance</th><th>Share</th></tr></thead>
            <tbody>{DEMO_HOLDERS.map((h) => (<tr key={h.address}><td>{h.address}</td><td>{h.balance}</td><td>{h.share}</td></tr>))}</tbody></table>
          )}
          about={(
            <div style={{ fontSize: 14 }}>
              <p>{token.description}</p>
              <p>Supply: {token.supply} {token.symbol} · Decimals: 6 · Trade fee: {token.feeBps / 100}% · Creator: <Link href={`/profile/${chainId}/${token.creator}`}>{token.creator}</Link></p>
              <p>Website: <a href={token.website} target="_blank" rel="noreferrer">{token.website}</a> · X: <a href={token.twitter} target="_blank" rel="noreferrer">{token.twitter}</a></p>
              <p style={{ color: "#6b7280" }}>Allocation: sale 80% · migration liquidity 10% · creator locked 10% (sample). LP/vesting terms are shown on the Releases tab of this token in the full build.</p>
            </div>
          )}
          releases={(
            <table><thead><tr><th>Lock</th><th>Recipient</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>{DEMO_RELEASES.filter((r) => r.token === token.symbol).map((r) => (
              <tr key={r.lock}><td><Link href={`/vesting/${chainId}/${r.lock}`}>{r.lock.slice(0, 10)}…</Link></td><td>{r.recipient.slice(0, 10)}…</td><td>{r.amount}</td><td>{r.status}</td></tr>
            ))}</tbody></table>
          )}
        />
      </Card>
      <FeeNote />
    </>
  );
}
