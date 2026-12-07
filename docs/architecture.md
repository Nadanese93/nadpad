# NadPad architecture

## Stack

- Next.js 16.5 App Router, React 19, strict TypeScript, viem 2.58
- `@ammora-protocol/sdk` **0.3.9** (exact), `@ammora-protocol/math` 0.3.0
- Node 24. No database in DEMO mode; browser local storage holds the
  watchlist, creation drafts and display settings.

## Mode separation (hard rule)

- **DEMO mode** (current): every page renders clearly labeled sample data
  from `src/lib/demo.ts`. No wallet, no RPC, no signing, no broadcast.
  The trade panel quotes with real `@ammora-protocol/math` segment math on
  the reviewed curve — locally only.
- **GIWA mode** (later): live reads via the SDK connected clients
  (`ALCClient`, `ALMMClient`, `ARLClient`, `AFSClient`) against GIWA
  Sepolia (91342) plus a connected wallet. GIWA mode must never silently
  fall back to DEMO data; unavailable live data shows an explicit
  unavailable state.

## Reviewed launch policy

- Default graduation target: **6.5 WETH** net quote reserve
  (`6500000000000000000` raw, 18-decimal WETH), ConcentratedV3 migration.
- Curve: one segment, Q64 sqrt prices, start ~6,500 wei per token-raw,
  terminal 100x. Max quote capacity ~5.5e19 wei; max base output
  ~8.47e14 raw of 1e15 total supply (1e9 tokens, 6 decimals).
- Migration liquidity: 100% permanently locked (partner 62.5% / creator
  37.5%). Static 1% fee schedule, creator fee share 50%.
- The config passes the real SDK validator offline
  (`validateALCSegmentedConfigV3`) — verified in `src/lib/sdk.ts` and via
  `POST /api/validate-config`.
- **Config #6 blocked**: chain 91342 / registry
  `0x6d043014972b87406C4757a5f2d655A24e0b0aF9` / config 6 / hash
  `0x6048908774397e0691bb0e19f72dabb790eb0d892d6081d3622b39e7f738e667`.
  Config #10 is not an automatic replacement.

## File map

- `src/config.ts` — brand, chain, SDK pins, blocked Config, graduation target
- `src/lib/demo.ts` — DEMO sample data (labeled)
- `src/lib/sdk.ts` — viem chain, reviewed config builder, offline validator,
  DEMO quote via SDK math
- `src/components/ui.tsx` — nav, banner, cards, trade panel, claim button
- `src/app/**/page.tsx` — the 27 pages from `docs/launchpad-pages.json`
- `src/app/api/health/route.ts` — health endpoint (docs start-local contract)
- `src/app/api/validate-config/route.ts` — offline config validation
- `scripts/start-local.mjs` — reviewed local-start helper from Ammora docs

## Hosting (GitHub Pages, added 7 Dec 2026)

- Static export (`output: "export"`, `basePath: "/nadpad"`,
  `trailingSlash: true`); `.github/workflows/deploy.yml` builds and deploys
  `out/` on every push to `main`. Live site (after repo exists):
  https://nadanese93.github.io/nadpad/
- `cacheComponents` + `partialPrefetching` are OFF — Next 16 rejects them
  with `output: "export"`. The `export const instant = false` lines were
  removed from the dynamic pages for the same reason. API routes were
  removed (cannot be statically exported); Create-wizard validation now
  calls the real SDK validator directly in the browser.
- **Live reads (read-only, no wallet)**: `src/lib/live.ts` + the
  `LiveChainCard` on the home page read the latest block and the real LAUT
  contract from the public GIWA Sepolia RPC in the browser. On RPC failure
  the card shows an explicit unavailable state; it never presents DEMO
  numbers as live. Everything else stays DEMO.

## Scope discipline

Docs: “The build is already complete. Do not add new features or change the
scope.” No community pages, discussion tabs, chat, comments or moderation
were added. No new features beyond the 27-page inventory and the 12
journeys in `docs/launchpad-pages.json`.
