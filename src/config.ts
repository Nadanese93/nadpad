// NadPad — brand and reviewed-profile configuration.
// Single source of truth for brand, chain, SDK pins and the reviewed
// graduation policy. Edit values here; pages read from this file only.
// No secrets, no private keys, no wallet material in this file.

export const BRAND = {
  name: "NadPad",
  tagline: "Launch memecoins on GIWA Sepolia",
  accent: "#6d28d9", // restrained violet
  text: "#1f2937", // graphite
  background: "#f9fafb",
} as const;

export const SDK = {
  sdkVersion: "0.3.9",
  mathVersion: "0.3.0",
  nodeVersion: "24",
  package: "@ammora-protocol/sdk",
} as const;

export const CHAIN = {
  id: 91342,
  name: "GIWA Sepolia",
  rpcUrl: "https://sepolia-rpc.giwa.io",
  explorerUrl: "https://sepolia-explorer.giwa.io",
  // Generation auto-route per docs; testnet profile only.
  generation: "auto-route",
  testnetOnly: true,
} as const;

// Reviewed graduation policy (docs: launchpad-graduation.json).
// Default target: 6.5 WETH net quote reserve, exact raw units for 18-decimal WETH.
export const GRADUATION = {
  targetWeth: "6.5",
  migrationQuoteThresholdRaw: 6500000000000000000n,
  quoteDecimals: 18,
  quoteSymbol: "WETH",
} as const;

// Quarantined non-graduating Config #6 identity — BLOCKED for new launches
// even when enabled. Never use as a template/default. Config #10 is NOT an
// automatic replacement for it.
export const BLOCKED_CONFIG_6 = {
  chainId: 91342,
  registry: "0x6d043014972b87406C4757a5f2d655A24e0b0aF9",
  configId: 6,
  configHash:
    "0x6048908774397e0691bb0e19f72dabb790eb0d892d6081d3622b39e7f738e667",
} as const;

export function isBlockedConfig(
  chainId: number,
  registry: string,
  configId: number,
  configHash?: string,
): boolean {
  if (chainId !== BLOCKED_CONFIG_6.chainId) return false;
  if (registry.toLowerCase() !== BLOCKED_CONFIG_6.registry.toLowerCase())
    return false;
  if (configId !== BLOCKED_CONFIG_6.configId) return false;
  if (configHash && configHash.toLowerCase() !== BLOCKED_CONFIG_6.configHash.toLowerCase())
    return false;
  return true;
}

// Fee model (docs): 1% trading fee on the curve; creator share of fees.
export const FEES = {
  tradeFeeBps: 100, // 1% per trade
  creatorFeeShareBps: 5000, // 50% of trading fees to the creator
} as const;

export const MODES = {
  demo: "DEMO",
  giwa: "GIWA",
} as const;
