// DEMO sample data for NadPad local preview.
// Clearly labeled sample data. NEVER presented as live chain state.
// Live (GIWA) mode must use real SDK reads and a connected wallet;
// DEMO mode never silently falls back to mock balances or receipts.

export type DemoToken = {
  address: string;
  name: string;
  symbol: string;
  creator: string;
  createdAt: string;
  priceWeth: number; // WETH per token (display only)
  marketCapWeth: number;
  curveProgress: number; // 0..1 of the 6.5 WETH graduation target
  quoteReserveWeth: number; // current net quote reserve on the curve
  holders: number;
  trades24h: number;
  volume24hWeth: number;
  change24h: number; // percent
  status: "Live" | "Ready to migrate" | "Graduated";
  description: string;
  website: string;
  twitter: string;
  supply: string;
  feeBps: number;
};

const CREATOR = "0x5128fc0eE20227154609f1101e94659DAf0689F6";

export const DEMO_TOKENS: DemoToken[] = [
  {
    address: "0xB34A55487aB6cF820E82a538678A8bce3D309D79",
    name: "Laulau Test",
    symbol: "LAUT",
    creator: CREATOR,
    createdAt: "2026-11-30",
    priceWeth: 0.0000000173,
    marketCapWeth: 0.0173,
    curveProgress: 0.0076,
    quoteReserveWeth: 0.000494631,
    holders: 2,
    trades24h: 2,
    volume24hWeth: 0.0015,
    change24h: 0.68,
    status: "Live",
    description:
      "First token launched on NadPad's predecessor flow — a test launch on GIWA Sepolia to learn the bonding curve.",
    website: "https://www.moralume.fun",
    twitter: "https://x.com/ranggagading99",
    supply: "1,000,000,000",
    feeBps: 100,
  },
  {
    address: "0xA11ce00000000000000000000000000000000001",
    name: "NadPad Inu",
    symbol: "NADINU",
    creator: "0x77aA000000000000000000000000000000000002",
    createdAt: "2026-12-05",
    priceWeth: 0.000000241,
    marketCapWeth: 0.241,
    curveProgress: 0.31,
    quoteReserveWeth: 2.015,
    holders: 148,
    trades24h: 86,
    volume24hWeth: 0.42,
    change24h: 12.4,
    status: "Live",
    description: "Community memecoin for NadPad early testers. No promises, testnet only.",
    website: "https://example.invalid/nadinu",
    twitter: "https://x.com/AmmoraHQ",
    supply: "1,000,000,000",
    feeBps: 100,
  },
  {
    address: "0xB00b000000000000000000000000000000000003",
    name: "Giwa Cat",
    symbol: "GCAT",
    creator: "0x99bB000000000000000000000000000000000004",
    createdAt: "2026-12-03",
    priceWeth: 0.000000518,
    marketCapWeth: 0.518,
    curveProgress: 0.62,
    quoteReserveWeth: 4.03,
    holders: 312,
    trades24h: 154,
    volume24hWeth: 0.87,
    change24h: -3.1,
    status: "Live",
    description: "The unofficial cat of GIWA Sepolia. Sample data for the NadPad demo.",
    website: "https://example.invalid/gcat",
    twitter: "https://x.com/AmmoraHQ",
    supply: "1,000,000,000",
    feeBps: 100,
  },
  {
    address: "0xC10s000000000000000000000000000000000005",
    name: "Baekho Moon",
    symbol: "MOON",
    creator: "0x11cC000000000000000000000000000000000006",
    createdAt: "2026-12-01",
    priceWeth: 0.000001104,
    marketCapWeth: 1.104,
    curveProgress: 0.97,
    quoteReserveWeth: 6.31,
    holders: 521,
    trades24h: 203,
    volume24hWeth: 1.12,
    change24h: 8.9,
    status: "Ready to migrate",
    description: "Near graduation: 6.31 of 6.5 WETH net quote reserve. Sample data.",
    website: "https://example.invalid/moon",
    twitter: "https://x.com/AmmoraHQ",
    supply: "1,000,000,000",
    feeBps: 100,
  },
  {
    address: "0x9A9a000000000000000000000000000000000007",
    name: "Sepolia Star",
    symbol: "STAR",
    creator: "0x22dD000000000000000000000000000000000008",
    createdAt: "2026-11-28",
    priceWeth: 0.00000231,
    marketCapWeth: 2.31,
    curveProgress: 1,
    quoteReserveWeth: 6.5,
    holders: 894,
    trades24h: 41,
    volume24hWeth: 0.19,
    change24h: 1.2,
    status: "Graduated",
    description: "Graduated to its destination pool. Sample data for the NadPad demo.",
    website: "https://example.invalid/star",
    twitter: "https://x.com/AmmoraHQ",
    supply: "1,000,000,000",
    feeBps: 100,
  },
  {
    address: "0xDeAd000000000000000000000000000000000009",
    name: "Testnet Tiger",
    symbol: "TIGER",
    creator: CREATOR,
    createdAt: "2026-12-06",
    priceWeth: 0.000000089,
    marketCapWeth: 0.089,
    curveProgress: 0.12,
    quoteReserveWeth: 0.78,
    holders: 57,
    trades24h: 33,
    volume24hWeth: 0.11,
    change24h: -1.8,
    status: "Live",
    description: "Second demo launch by the NadPad creator account. Testnet only.",
    website: "https://example.invalid/tiger",
    twitter: "https://x.com/ranggagading99",
    supply: "1,000,000,000",
    feeBps: 100,
  },
];

export function getDemoToken(address: string): DemoToken | undefined {
  return DEMO_TOKENS.find(
    (t) => t.address.toLowerCase() === address.toLowerCase(),
  );
}

export type DemoTrade = {
  hash: string;
  token: string;
  side: "Buy" | "Sell";
  amountToken: string;
  amountWeth: string;
  trader: string;
  time: string;
  status: "Confirmed" | "Pending" | "Reverted";
};

export const DEMO_TRADES: DemoTrade[] = [
  {
    hash: "0x644a052ecc2d93af165a37edba3ddde9c0ddfe47967f552186fe8d2617f7f7b1",
    token: "LAUT",
    side: "Buy",
    amountToken: "57,001,130.16299 LAUT",
    amountWeth: "0.001 WETH",
    trader: CREATOR,
    time: "2026-11-30 06:16 WIB",
    status: "Confirmed",
  },
  {
    hash: "0x4b83ea5231a76b87f284d7d4bccc481d3193f9daf7093a20fdd464855c8ba77a",
    token: "LAUT",
    side: "Sell",
    amountToken: "28,500,565.081495 LAUT",
    amountWeth: "0.000503421670152478 WETH",
    trader: CREATOR,
    time: "2026-11-30 06:21 WIB",
    status: "Confirmed",
  },
  {
    hash: "0xdemo000000000000000000000000000000000000000000000000000000000001",
    token: "NADINU",
    side: "Buy",
    amountToken: "1,250,000 NADINU",
    amountWeth: "0.02 WETH",
    trader: "0x77aA000000000000000000000000000000000002",
    time: "2026-12-07 12:40 WIB",
    status: "Confirmed",
  },
  {
    hash: "0xdemo000000000000000000000000000000000000000000000000000000000002",
    token: "GCAT",
    side: "Sell",
    amountToken: "420,000 GCAT",
    amountWeth: "0.011 WETH",
    trader: "0x99bB000000000000000000000000000000000004",
    time: "2026-12-07 12:31 WIB",
    status: "Confirmed",
  },
  {
    hash: "0xdemo000000000000000000000000000000000000000000000000000000000003",
    token: "MOON",
    side: "Buy",
    amountToken: "3,000,000 MOON",
    amountWeth: "0.05 WETH",
    trader: "0x11cC000000000000000000000000000000000006",
    time: "2026-12-07 12:05 WIB",
    status: "Pending",
  },
];

export type DemoHolder = { address: string; balance: string; share: string };

export const DEMO_HOLDERS: DemoHolder[] = [
  { address: CREATOR, balance: "28,500,565.08 LAUT", share: "2.85%" },
  { address: "0x77aA000000000000000000000000000000000002", balance: "12,000,000 LAUT", share: "1.20%" },
  { address: "0x99bB000000000000000000000000000000000004", balance: "5,500,000 LAUT", share: "0.55%" },
];

export const DEMO_POSITIONS = [
  {
    key: "almm-nadinu-bin-12",
    model: "ALMM",
    token: "NADINU",
    range: "Bins 12–18",
    liquidityWeth: "0.84",
    feesClaimableWeth: "0.0031",
    status: "Active",
  },
  {
    key: "arl-gcat-full-range",
    model: "ARL",
    token: "GCAT",
    range: "Full range",
    liquidityWeth: "1.20",
    feesClaimableWeth: "0.0077",
    status: "Active",
  },
];

export const DEMO_RELEASES = [
  {
    lock: "0x10cK00000000000000000000000000000000000010",
    token: "NADINU",
    recipient: CREATOR,
    amount: "25,000,000 NADINU",
    cliff: "2026-12-14",
    periods: "12 monthly",
    claimed: "0",
    status: "Locked",
  },
  {
    lock: "0x10cK00000000000000000000000000000000000011",
    token: "MOON",
    recipient: "0x11cC000000000000000000000000000000000006",
    amount: "10,000,000 MOON",
    cliff: "2026-12-07",
    periods: "6 monthly",
    claimed: "1,666,666 MOON",
    status: "Partially claimed",
  },
];

export const DEMO_EARN_MODULES = [
  {
    module: "stake2earn",
    name: "Stake-to-Earn",
    chainId: 91342,
    contract: "0xE4rn000000000000000000000000000000000012",
    apy: "12.4% (sample)",
    status: "Enabled",
  },
  {
    module: "yield-vault",
    name: "Yield Vault",
    chainId: 91342,
    contract: "0xE4rn000000000000000000000000000000000013",
    apy: "8.1% (sample)",
    status: "Enabled",
  },
  {
    module: "points-boost",
    name: "Points Boost",
    chainId: 91342,
    contract: "0xE4rn000000000000000000000000000000000014",
    apy: "—",
    status: "Coming soon",
  },
];

export const DEMO_ACTIVITY = [
  { type: "Launch", token: "TIGER", detail: "Token created on GIWA Sepolia", time: "2026-12-06 09:14 WIB", status: "Confirmed" },
  { type: "Trade", token: "LAUT", detail: "Sold 28,500,565 LAUT for 0.000503 WETH", time: "2026-11-30 06:21 WIB", status: "Confirmed" },
  { type: "Trade", token: "LAUT", detail: "Bought 57,001,130 LAUT for 0.001 WETH", time: "2026-11-30 06:16 WIB", status: "Confirmed" },
  { type: "Launch", token: "LAUT", detail: "Token created on GIWA Sepolia", time: "2026-11-30 06:08 WIB", status: "Confirmed" },
  { type: "Claim", token: "MOON", detail: "Vesting claim 1,666,666 MOON", time: "2026-12-07 08:02 WIB", status: "Confirmed" },
];

export const DEMO_REVENUE = {
  claimableWeth: "0.000024",
  lifetimeWeth: "0.000031",
  note: "Creator fees from bonding-curve trades (DEMO sample; live value is read from the AFS fee vault in GIWA mode).",
};

export const DEMO_OPERATOR = {
  pendingReviews: 2,
  openIncidents: 1,
  deployments: 1,
  configs: 3,
  note: "Operator preview is DEMO-only. Real operator actions require an authenticated owner session; nothing here grants live authority.",
};

export const DEMO_MARKET = {
  tokensLive: 6,
  graduated24h: 1,
  volume24hWeth: 2.8,
  traders24h: 412,
};
