# NadPad — Owner Guide

## Restart the local demo

```sh
cd /home/hatch/workspace/ammora-builder-launchpad
npm run start:local
```

Open the printed URL (default http://localhost:3000). Keep the terminal
session alive while reviewing. Stop with Ctrl+C.

## Review checklist (DEMO mode)

1. Home (`/`) — featured token, market stats, token feed, scenario selector.
2. Token detail (`/launch/91342/0xB34A55487aB6cF820E82a538678A8bce3D309D79`) —
   chart, research tabs (trades / holders / about / releases), DEMO trade
   panel. Try a buy quote: 0.01 WETH should quote ~1,536,000 LAUT.
3. Create (`/create`) — walk the 5 steps; on Review, click “Validate
   config (SDK, offline)” — it must report **Config valid**.
4. Creator (`/creator`), Portfolio (`/portfolio`), Revenue (`/revenue`),
   Vesting (`/vesting`), Liquidity (`/liquidity`), Earn (`/earn`),
   Rewards (`/rewards`), Terminal (`/terminal`), Operator (`/operator`).
5. Settings (`/settings`) — change a preference, save, reload: it persists.

## Modes

- **DEMO** (current): labeled sample data, no wallet, no transactions.
- **GIWA** (later): live reads + connected wallet. Needs the owner to
  connect a wallet and approve the deployment target.

## Next steps (need the owner)

1. Choose hosting (free tier is fine) and connect the account.
2. Deploy the app (operator Deployment screen, authenticated session).
3. Post the build on X from @ranggagading99 and submit the Builder
   mission at ammora.org/waitlist (project name, website link, X post link).
