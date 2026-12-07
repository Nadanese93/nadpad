"use client";
import { useState } from "react";
import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";
import { DEMO_TOKENS, DEMO_TRADES, DEMO_HOLDERS, DEMO_POSITIONS, DEMO_RELEASES, DEMO_EARN_MODULES, DEMO_ACTIVITY, DEMO_REVENUE, DEMO_OPERATOR, DEMO_MARKET, getDemoToken } from "@/lib/demo";
import { CHAIN, GRADUATION, FEES, BRAND, BLOCKED_CONFIG_6 } from "@/config";
import { buildNadPadLaunchConfig, nadpadSegments, validateLaunchConfig } from "@/lib/sdk";
import Link from "next/link";

type Step = "details" | "policy" | "allocations" | "firstbuy" | "review";

export default function CreatePage() {
  const [step, setStep] = useState<Step>("details");
  const [name, setName] = useState("NadPad Test");
  const [symbol, setSymbol] = useState("NADTEST");
  const [desc, setDesc] = useState("A test memecoin on NadPad (DEMO draft).");
  const [creator, setCreator] = useState("0x13cD27a6E337097dB858C9C4FA472FbAd2F2c637");
  const [supply, setSupply] = useState("1000000000");
  const [firstBuy, setFirstBuy] = useState("0");
  const [draftSaved, setDraftSaved] = useState(false);
  const [validating, setValidating] = useState(false);
  const [validation, setValidation] = useState<{ ok: boolean; error?: string; detail?: Record<string, unknown> } | null>(null);

  const saveDraft = () => {
    try {
      localStorage.setItem("nadpad-create-draft", JSON.stringify({ name, symbol, desc, creator, supply, firstBuy, savedAt: new Date().toISOString() }));
      setDraftSaved(true);
    } catch { setDraftSaved(false); }
  };

  // Client-side SDK validation (static export has no /api routes).
  // Same check the old POST /api/validate-config ran, via the real SDK
  // validator in the browser: offline, no RPC, no wallet, no signing.
  const runValidation = async () => {
    setValidating(true);
    setValidation(null);
    try {
      const creatorAddr = creator.trim() as `0x${string}`;
      if (!/^0x[0-9a-fA-F]{40}$/.test(creatorAddr)) {
        setValidation({ ok: false, error: "Creator must be a valid 0x address." });
        return;
      }
      const config = buildNadPadLaunchConfig(creatorAddr);
      const supplyRaw = BigInt(supply || "0") * 10n ** 6n;
      if (supplyRaw > 0n) config.totalSupply = supplyRaw;
      config.tokenDecimals = 6;
      const result = validateLaunchConfig(config, nadpadSegments());
      if (!result.ok) {
        setValidation({ ok: false, error: result.error });
        return;
      }
      setValidation({
        ok: true,
        detail: {
          validator: "@ammora-protocol/sdk 0.3.9 validateALCSegmentedConfigV3",
          threshold: "6.5 WETH net quote reserve",
          migrationQuoteThresholdRaw: "6500000000000000000",
          creatorFeeShareBps: config.creatorFeeShareBps,
          tradeFeeBps: config.cliffFeeBps,
          migrationMode: "ConcentratedV3 (0)",
          configBlocked6: false,
        },
      });
    } catch (e) {
      setValidation({ ok: false, error: e instanceof Error ? e.message : String(e) });
    } finally {
      setValidating(false);
    }
  };

  const steps: Array<[Step, string]> = [
    ["details", "1. Details"],
    ["policy", "2. Policy"],
    ["allocations", "3. Allocations"],
    ["firstbuy", "4. First buy"],
    ["review", "5. Review"],
  ];
  const input = { display: "block", width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 8, marginTop: 4 } as const;
  const label = { fontSize: 13, color: "#6b7280", display: "block", marginBottom: 12 } as const;

  return (
    <>
      <PageHeader title="Create a token" subtitle="Details → approved policy → allocations → optional first buy → review → create. Drafts are saved locally (no secrets). Live Create needs a connected wallet and an approved Config." />
      <WalletNotice />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {steps.map(([s, labelText]) => (
          <button key={s} onClick={() => setStep(s)} style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid " + (step === s ? "#6d28d9" : "#d1d5db"), background: step === s ? "#ede9fe" : "#fff", cursor: "pointer" }}>{labelText}</button>
        ))}
      </div>

      {step === "details" && (
        <Card title="Token details">
          <label style={label}>Name<input style={input} value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label style={label}>Symbol<input style={input} value={symbol} onChange={(e) => setSymbol(e.target.value.toUpperCase())} /></label>
          <label style={label}>Description<textarea style={{ ...input, minHeight: 80 }} value={desc} onChange={(e) => setDesc(e.target.value)} /></label>
          <label style={label}>Creator address (DEMO placeholder — replace with your connected wallet in GIWA mode)<input style={input} value={creator} onChange={(e) => setCreator(e.target.value)} /></label>
          <label style={label}>Total supply (tokens)<input style={input} value={supply} onChange={(e) => setSupply(e.target.value.replace(/[^0-9]/g, ""))} /></label>
          <button onClick={() => { saveDraft(); setStep("policy"); }} style={{ padding: "10px 18px", background: "#6d28d9", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>Save draft & continue</button>
          {draftSaved ? <span style={{ marginLeft: 10, fontSize: 13, color: "#065f46" }}>Draft saved locally.</span> : null}
        </Card>
      )}

      {step === "policy" && (
        <Card title="Approved policy">
          <p style={{ fontSize: 14 }}>Recommended default policy (reviewed): <strong>Standard target — 6.5 WETH</strong> net quote reserve ({GRADUATION.migrationQuoteThresholdRaw.toString()} raw, 18-decimal WETH). Graduation mode: Concentrated (V4, 0). Trade fee 1%, creator fee share 50% of fees.</p>
          <p style={{ fontSize: 14, color: "#b91c1c" }}><strong>Blocked:</strong> Config #6 (registry {BLOCKED_CONFIG_6.registry.slice(0, 12)}…, config 6) is blocked for new launches even when enabled. Config #10 is not an automatic replacement — a reviewed, graduation-qualified policy is required.</p>
          <p style={{ fontSize: 13, color: "#6b7280" }}>Live presets require an operator-reviewed Config identity. Tiny quick-graduation presets are hidden from the normal recommended path and live only in an operator-enabled test profile.</p>
          <button onClick={() => setStep("allocations")} style={{ padding: "10px 18px", background: "#6d28d9", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>Accept policy & continue</button>
        </Card>
      )}

      {step === "allocations" && (
        <Card title="Allocations & releases">
          <table><thead><tr><th>Bucket</th><th>Share</th><th>Terms</th></tr></thead>
          <tbody>
            <tr><td>Sale (bonding curve)</td><td>80%</td><td>Sold through the segmented curve</td></tr>
            <tr><td>Migration liquidity</td><td>10%</td><td>100% permanently locked (partner 62.5% / creator 37.5%)</td></tr>
            <tr><td>Creator locked</td><td>10%</td><td>Vested, 12 monthly periods after a 1-day cliff (sample)</td></tr>
          </tbody></table>
          <p style={{ fontSize: 13, color: "#6b7280" }}>Rounding and remainder go to the creator recipient. No third-party beneficiaries are silently added.</p>
          <button onClick={() => setStep("firstbuy")} style={{ padding: "10px 18px", background: "#6d28d9", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>Continue</button>
        </Card>
      )}

      {step === "firstbuy" && (
        <Card title="Optional first buy">
          <label style={label}>First buy (WETH, 0 = none)<input style={input} value={firstBuy} onChange={(e) => setFirstBuy(e.target.value.replace(/[^0-9.]/g, ""))} /></label>
          <p style={{ fontSize: 13, color: "#6b7280" }}>A first buy is optional. Only entry 0 receives the launch minimum fee; a referrer on entry 0 earns nothing — the SDK validator rejects that footgun before signing.</p>
          <button onClick={() => setStep("review")} style={{ padding: "10px 18px", background: "#6d28d9", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>Continue to review</button>
        </Card>
      )}

      {step === "review" && (
        <Card title="Review & validate (offline SDK check)">
          <table><tbody>
            <tr><td>Name</td><td>{name} (${symbol})</td></tr>
            <tr><td>Supply</td><td>{Number(supply).toLocaleString("en-US")} tokens (6 decimals)</td></tr>
            <tr><td>Graduation target</td><td>6.5 WETH net quote reserve</td></tr>
            <tr><td>Trade fee / creator share</td><td>1% / 50% of fees</td></tr>
            <tr><td>First buy</td><td>{firstBuy} WETH</td></tr>
            <tr><td>Config #6</td><td>Blocked — not used</td></tr>
          </tbody></table>
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            <button onClick={runValidation} disabled={validating} style={{ padding: "10px 18px", background: "#6d28d9", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>{validating ? "Validating…" : "Validate config (SDK, offline)"}</button>
          </div>
          {validation && (
            <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: validation.ok ? "#ecfdf5" : "#fef2f2", border: "1px solid " + (validation.ok ? "#a7f3d0" : "#fecaca"), fontSize: 14 }}>
              {validation.ok ? (
                <>
                  <strong>Config valid.</strong> {String((validation.detail as { validator?: string })?.validator ?? "")}
                  <div style={{ fontSize: 13, color: "#065f46" }}>Threshold 6.5 WETH · migration ConcentratedV3 · creator fee share 50% · Config #6 not used.</div>
                </>
              ) : (
                <><strong>Config invalid.</strong> {validation.error}</>
              )}
            </div>
          )}
          <p style={{ fontSize: 13, color: "#6b7280", marginTop: 12 }}>
            Live Create is unavailable in DEMO mode: it needs a connected wallet, an approved Config and an operator authorization. The DEMO result below shows the flow without broadcasting anything.
          </p>
          <Link href="/create/result/91342/demo" style={{ display: "inline-block", padding: "10px 18px", background: "#fff", color: "#6d28d9", border: "1px solid #6d28d9", borderRadius: 8, textDecoration: "none" }}>
            View DEMO creation result →
          </Link>
        </Card>
      )}
    </>
  );
}
