# NadPad — memecoin launchpad on GIWA Sepolia (testnet)

Built with the Ammora SDK **0.3.9** (Math 0.3.0), Next.js App Router, React,
strict TypeScript and viem. Chain: **GIWA Sepolia (91342)**. Testnet only —
never use real funds.

## Quick start (local DEMO)

```sh
npm run start:local
```

This installs locked dependencies (first run), starts the dev server,
verifies its own health response and homepage, and keeps the server alive.
Open the printed URL (default http://localhost:3000).

Other commands:

```sh
npm run dev        # dev server only
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
```

## Public deployment (GitHub Pages)

- **Live site**: https://nadanese93.github.io/nadpad/ (repo:
  https://github.com/Nadanese93/nadpad)
- **How it deploys**: static export (`output: "export"`, `basePath:
  "/nadpad"`, `trailingSlash: true`). Every push to `main` runs
  `.github/workflows/deploy.yml`: `npm ci` → `npm run typecheck` →
  `npm run build` → deploy `out/` to GitHub Pages. No secrets, no wallet.
- **Rebuild / redeploy locally**:
  ```sh
  npm run build   # writes out/
  ```
  Then push to `main`; the workflow redeploys automatically.
- **Live vs DEMO**: the home page has a "Live on GIWA Sepolia" card that
  reads the latest block + the real LAUT contract (name / symbol /
  totalSupply / creator balance) from the public GIWA Sepolia RPC in the
  browser — no wallet. If the RPC is unreachable it shows an explicit
  unavailable state. Everything else (token feed, prices, trades, quotes)
  is still clearly labeled DEMO sample data.
- **Note**: `cacheComponents` and `partialPrefetching` are disabled in
  `next.config.ts` because Next 16 does not support them with
  `output: "export"`. The Create wizard validates the launch config with
  the real SDK validator directly in the browser (the old
  `POST /api/validate-config` route was removed — API routes cannot be
  statically exported).

- All **27 pages** from `docs/launchpad-pages.json`: discovery, token
  detail + DEMO trading, creation wizard, creator/operator workspaces,
  portfolio, revenue, vesting, liquidity, earn, rewards, terminal, help,
  settings, terms and privacy. See `docs/page-coverage.json`.
- **DEMO mode**: clearly labeled sample data, no wallet needed. The trade
  panel quotes with the real `@ammora-protocol/math` segment functions on
  the reviewed NadPad curve — locally, nothing is broadcast.
- **Create wizard**: details → reviewed 6.5 WETH policy → allocations →
  optional first buy → review. The review step validates the launch config
  offline with the real SDK validator (`validateALCSegmentedConfigV3`,
  called directly in the browser). The config passes.
- **Reviewed policy**: default graduation target **6.5 WETH** net quote
  reserve (`6500000000000000000` raw). **Config #6 is blocked** for new
  launches (chain 91342 / registry
  `0x6d043014972b87406C4757a5f2d655A24e0b0aF9` / config 6); Config #10 is
  not an automatic replacement.

## What is NOT done (later steps, need the owner)

- **GitHub repo**: creation via the GitHub App integration is blocked
  (403 "Resource not accessible by integration") — the repo
  `Nadanese93/nadpad` must be created as an empty PUBLIC repo by the
  owner (or via the browser), with the Muse GitHub App installed on it;
  then push this source to `main` and the Pages workflow deploys it.
- **GIWA mode**: live writes and wallet connection are not wired; DEMO mode
  never silently substitutes sample data for live state. Only read-only
  live reads (latest block + LAUT contract) are live.
- **Deploy**: no hosting provisioned; the operator Deployment screen is a
  dry-run preview only.
- **Builder mission submit**: needs the hosted public URL + X post link.

## Docs

- `docs/architecture.md` — stack, data flow, mode separation
- `docs/page-coverage.json` — the 27 pages and their status
- `docs/feature-coverage.json` — SDK capability mapping (203-command
  inventory is summarized; full per-command mapping is future work)
- `docs/launchpad-pages.json` — canonical page inventory from Ammora docs
- `OWNER_GUIDE.md` — restart command and review checklist
- `SETUP_REQUIRED.md` — unresolved values (hosting, wallet connector)
