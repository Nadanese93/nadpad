"use client";
import { useEffect, useState } from "react";
import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";

const KEY = "nadpad-settings";

export default function SettingsPage() {
  const [theme, setTheme] = useState("Light");
  const [currency, setCurrency] = useState("WETH");
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? "{}");
      if (s.theme) setTheme(s.theme);
      if (s.currency) setCurrency(s.currency);
    } catch { /* ignore */ }
  }, []);
  const save = () => {
    localStorage.setItem(KEY, JSON.stringify({ theme, currency }));
    setSaved(true);
  };
  return (
    <>
      <PageHeader title="Settings" subtitle="Presentation preferences, saved in this browser. Reload the page to see them persist." />
      <Card title="Preferences">
        <label style={{ display: "block", marginBottom: 12, fontSize: 14 }}>Theme
          <select value={theme} onChange={(e) => setTheme(e.target.value)} style={{ display: "block", marginTop: 4, padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 8 }}>
            <option>Light</option>
            <option>Dark (preview only)</option>
          </select>
        </label>
        <label style={{ display: "block", marginBottom: 12, fontSize: 14 }}>Display currency
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={{ display: "block", marginTop: 4, padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 8 }}>
            <option>WETH</option>
            <option>ETH</option>
          </select>
        </label>
        <button onClick={save} style={{ padding: "10px 18px", background: "#6d28d9", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>Save settings</button>
        {saved ? <span style={{ marginLeft: 10, fontSize: 13, color: "#065f46" }}>Saved. Reload to verify persistence.</span> : null}
      </Card>
      <Card title="Wallet & network">
        <p style={{ fontSize: 14, color: "#6b7280" }}>Network: GIWA Sepolia (91342), testnet only. Wallet connection is a later, explicit step and is not configured in this DEMO build.</p>
      </Card>
    </>
  );
}
