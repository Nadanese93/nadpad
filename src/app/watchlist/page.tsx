"use client";
import { useEffect, useState } from "react";
import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import Link from "next/link";

const KEY = "nadpad-watchlist";

export default function WatchlistPage() {
  const [saved, setSaved] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch { setSaved([]); }
    setLoaded(true);
  }, []);
  const remove = (addr: string) => {
    const next = saved.filter((a) => a !== addr);
    setSaved(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };
  const tokens = DEMO_TOKENS.filter((t) => saved.includes(t.address));
  return (
    <>
      <PageHeader title="Watchlist" subtitle="Saved tokens, persisted in this browser (local storage). Account sync needs an authenticated backend and is not configured." />
      {!loaded ? <p>Loading…</p> : tokens.length === 0 ? (
        <Card title="Empty watchlist">
          <p style={{ color: "#6b7280" }}>You have not saved any tokens yet. Open a token and use “Save to watchlist” on its detail page. (DEMO: saving is available on the token page in this preview.)</p>
          <Link href="/launches">Browse launches →</Link>
        </Card>
      ) : (
        <>
          {tokens.map((t) => (
            <div key={t.address} style={{ position: "relative" }}>
              <TokenRow token={t} />
              <button onClick={() => remove(t.address)} style={{ position: "absolute", right: 12, top: 12, padding: "4px 10px", borderRadius: 8, border: "1px solid #d1d5db", background: "#fff", cursor: "pointer" }}>Remove</button>
            </div>
          ))}
        </>
      )}
    </>
  );
}
