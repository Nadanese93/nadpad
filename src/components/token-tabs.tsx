"use client";
// Client-side tab switcher for the token Research card.
// Static export has no searchParams on the server, so the active tab lives
// in browser state (default: trades). Same content as the old ?tab= links.
import { useState, type ReactNode } from "react";

const TABS = ["trades", "holders", "about", "releases"] as const;
type Tab = (typeof TABS)[number];

export function TokenTabs({
  trades,
  holders,
  about,
  releases,
}: Record<Tab, ReactNode>) {
  const [tab, setTab] = useState<Tab>("trades");
  const content = { trades, holders, about, releases }[tab];
  return (
    <>
      <div
        style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}
      >
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "8px 14px",
              borderRadius: 999,
              border: "1px solid " + (tab === t ? "#6d28d9" : "#d1d5db"),
              background: tab === t ? "#ede9fe" : "#fff",
              color: "#1f2937",
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {content}
    </>
  );
}
