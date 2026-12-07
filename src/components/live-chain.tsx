"use client";
// Live on-chain card for the home page. Reads run in the browser against the
// public GIWA Sepolia RPC (no wallet). Three states only:
// - loading: "Memuat data live…"
// - live: real on-chain values, labeled LIVE
// - error: explicit unavailable state; DEMO numbers are never shown as live.
import { useEffect, useState } from "react";
import { Card } from "@/components/ui";
import { CHAIN } from "@/config";
import { formatTokens } from "@/lib/sdk";
import {
  fetchLiveChain,
  LAUT_ADDRESS,
  LAUT_CREATOR,
  type LiveChainData,
} from "@/lib/live";

type State =
  | { status: "loading" }
  | { status: "live"; data: LiveChainData }
  | { status: "error"; error: string };

export function LiveChainCard() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let alive = true;
    fetchLiveChain()
      .then((data) => {
        if (alive) setState({ status: "live", data });
      })
      .catch((e) => {
        if (alive)
          setState({
            status: "error",
            error: e instanceof Error ? e.message : String(e),
          });
      });
    return () => {
      alive = false;
    };
  }, []);

  if (state.status === "loading") {
    return (
      <Card title="Live on GIWA Sepolia — on-chain (read-only)">
        <p style={{ fontSize: 14, color: "#6b7280" }}>
          Memuat data live dari GIWA Sepolia…
        </p>
      </Card>
    );
  }

  if (state.status === "error") {
    return (
      <Card title="Live on GIWA Sepolia — on-chain (read-only)">
        <p style={{ fontSize: 14 }}>
          <strong>Data live tidak tersedia saat ini.</strong> RPC GIWA Sepolia
          tidak merespons ({state.error}). Data lain di halaman ini tetap
          DEMO.
        </p>
      </Card>
    );
  }

  const { data } = state;
  return (
    <Card title="Live on GIWA Sepolia — on-chain (read-only)">
      <p style={{ fontSize: 13, color: "#065f46", marginTop: 0 }}>
        ● LIVE — dibaca langsung dari chain {CHAIN.id} ({CHAIN.name}), tanpa
        wallet.
      </p>
      <table>
        <tbody>
          <tr>
            <td>Latest block</td>
            <td>{data.blockNumber.toString()}</td>
          </tr>
          <tr>
            <td>LAUT token</td>
            <td>
              {data.laut.name} (${data.laut.symbol}) · {data.laut.decimals}{" "}
              decimals · total supply{" "}
              {formatTokens(data.laut.totalSupply, data.laut.decimals)} LAUT
            </td>
          </tr>
          <tr>
            <td>Creator LAUT balance</td>
            <td>
              {formatTokens(data.creatorLautBalance, data.laut.decimals)} LAUT
              ({LAUT_CREATOR.slice(0, 6)}…{LAUT_CREATOR.slice(-4)})
            </td>
          </tr>
        </tbody>
      </table>
      <p style={{ fontSize: 13, color: "#6b7280" }}>
        Kontrak:{" "}
        <a
          href={`${CHAIN.explorerUrl}/address/${LAUT_ADDRESS}`}
          target="_blank"
          rel="noreferrer"
        >
          {LAUT_ADDRESS}
        </a>{" "}
        · Token feed dan harga di bawah ini masih DEMO.
      </p>
    </Card>
  );
}
