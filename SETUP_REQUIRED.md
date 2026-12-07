# SETUP_REQUIRED.md — unresolved values for NadPad

Collected while building. Nothing here blocks the local DEMO; each item
blocks a later step. Do not invent values for these.

| # | Needed for | Missing value / choice | Status |
|---|------------|------------------------|--------|
| 1 | Public hosting | GitHub Pages chosen (free). Repo creation blocked: GitHub App cannot create repos (403) — owner must create empty PUBLIC repo `Nadanese93/nadpad` + install Muse GitHub App on it; source + workflow ready to push | Blocked on owner — code ready |
| 2 | GIWA mode | Wallet connector project config (WalletConnect project ID or injected-wallet-only) | Unresolved — owner picks |
| 3 | Live Config | Reviewed, graduation-qualified Config identity for real launches (Config #6 is blocked; #10 is not an automatic replacement) | Unresolved — operator review |
| 4 | Fee recipients | Creator/partner recipient addresses for the live policy | Unresolved — owner supplies |
| 5 | Production hostname | https://nadanese93.github.io/nadpad/ (after repo exists + first push) | Ready, pending repo |
| 6 | Storage adapter | Operator-configured storage for token images/metadata (local filesystem is used in DEMO) | Unresolved — owner picks |
| 7 | Builder mission submit | Public website URL (ready after deploy) + X post link (owner posts on X) | After deploy + X post |

No secrets are stored in this repo. Never put a private key, seed phrase or
API secret in `.env`, chat or client-side code.
