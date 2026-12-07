// NadPad SDK wiring — @ammora-protocol/sdk 0.3.9 + Math 0.3.0.
// Everything here runs OFFLINE (no RPC, no wallet, no signing):
// - the reviewed 6.5 WETH launch config, validated by the real SDK validator
// - DEMO trade quotes via the real @ammora-protocol/math segment functions
// Live (GIWA) reads/writes need a connected wallet and are a later step;
// DEMO mode never pretends these offline numbers are on-chain state.

import {
  ALCFeeSchedulerMode,
  ALCPostMigrationCollectFeeMode,
  ALCSegmentedV3ActivationType,
  ALCSegmentedV3CollectFeeMode,
  ALCSegmentedV3MigrationMode,
  validateALCSegmentedConfigV3,
  type ALCSegmentedConfigV3,
  type ALCSegmentedV3Segment,
} from "@ammora-protocol/sdk";
import {
  maxBaseOutput,
  maxQuoteInput,
  segmentedExactInput,
} from "@ammora-protocol/math";
import { defineChain } from "viem";
import { CHAIN, GRADUATION, isBlockedConfig } from "@/config";

export const giwaSepolia = defineChain({
  id: CHAIN.id,
  name: CHAIN.name,
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: { default: { http: [CHAIN.rpcUrl] } },
  blockExplorers: {
    default: { name: "GIWA Sepolia Explorer", url: CHAIN.explorerUrl },
  },
  testnet: true,
});

// WETH on GIWA Sepolia (same address the published Ammora example uses).
export const GIWA_WETH = "0x4200000000000000000000000000000000000006" as const;

// Q64 sqrt prices (the SDK math package uses Q64, not Q96):
// price (quote-raw per token-raw) = (sqrtPrice / 2^64)^2.
// Start price ~6,500 wei per token-raw; terminal price 100x higher.
export const NADPAD_CURVE = {
  startSqrtPrice: 1487200000000000000000n,
  upperSqrtPrice: 14872000000000000000000n,
  liquidity: 1400000000000000000000000000000000000n,
  tokenDecimals: 6,
  totalSupply: 1000000000n * 10n ** 6n,
} as const;

export function nadpadSegments(): ALCSegmentedV3Segment[] {
  return [
    {
      lowerSqrtPrice: NADPAD_CURVE.startSqrtPrice,
      upperSqrtPrice: NADPAD_CURVE.upperSqrtPrice,
      liquidity: NADPAD_CURVE.liquidity,
    },
  ];
}

// The reviewed NadPad launch config. Verified offline against the real SDK
// validator (validateALCSegmentedConfigV3 passes): 6.5 WETH graduation
// target, 100% of migration liquidity permanently locked (partner 62.5% /
// creator 37.5%), static 1% fee schedule, creator fee share 50%.
export function buildNadPadLaunchConfig(
  creator: `0x${string}`,
): ALCSegmentedConfigV3 {
  return {
    quoteToken: GIWA_WETH,
    partnerRecipient: creator,
    poolCreationFee: 0n,
    totalSupply: NADPAD_CURVE.totalSupply,
    tokenDecimals: NADPAD_CURVE.tokenDecimals,
    startSqrtPrice: NADPAD_CURVE.startSqrtPrice,
    cliffFeeBps: 100,
    creatorFeeShareBps: 5000,
    partnerFeeShareBps: 0,
    referralShareOfProtocolBps: 0,
    feeNumberOfPeriods: 0,
    feePeriodFrequency: 0,
    feeReductionFactorBps: 0,
    feeSchedulerMode: ALCFeeSchedulerMode.Static,
    rateLimiterEnabled: false,
    rateLimiterFeeIncrementBps: 0,
    rateLimiterDuration: 0,
    rateLimiterReferenceAmount: 0n,
    dynamicFeeEnabled: false,
    maxVolatilityAccumulator: 0,
    variableFeeControl: 0,
    dynamicFeeBinStepBps: 0,
    dynamicFeeFilterPeriod: 0,
    dynamicFeeDecayPeriod: 0,
    dynamicFeeReductionFactorBps: 0,
    dynamicFeeBinStepQ64: 0n,
    collectFeeMode: ALCSegmentedV3CollectFeeMode.QuoteToken,
    enableFirstSwapWithMinFee: false,
    migrationQuoteThreshold: GRADUATION.migrationQuoteThresholdRaw,
    migrationBaseThreshold: 0n, // derived destination base at migration
    leftoverReceiver: creator,
    migrationQuoteFeeBps: 0,
    creatorMigrationFeeShareBps: 0,
    protocolLiquidityMigrationFeeBps: 20,
    postMigrationFeeBps: 100,
    postMigrationProtocolShareBps: 0,
    postMigrationCreatorShareBps: 0,
    postMigrationCompoundingFeeBps: 0,
    postMigrationCollectFeeMode: ALCPostMigrationCollectFeeMode.BothToken,
    migrationMode: ALCSegmentedV3MigrationMode.ConcentratedV3,
    postMigrationSqrtMinPrice: 740000000000000000000n,
    postMigrationSqrtMaxPrice: 29740000000000000000000n,
    postMigrationLiquidity: 10000000000000000000000000n,
    liquidityDistribution: {
      partner: creator,
      partnerUnlockedBps: 0,
      partnerPermanentLockedBps: 6250,
      creatorPermanentLockedBps: 3750,
      partnerVesting: {
        allocationBps: 0,
        bpsPerPeriod: 0,
        numberOfPeriods: 0,
        periodFrequency: 0,
        cliffDuration: 0,
      },
      creatorVesting: {
        allocationBps: 0,
        bpsPerPeriod: 0,
        numberOfPeriods: 0,
        periodFrequency: 0,
        cliffDuration: 0,
      },
    },
    lockedBaseVesting: {
      cliffUnlockAmount: 0n,
      amountPerPeriod: 0n,
      numberOfPeriods: 0,
      frequency: 0n,
      cliffDuration: 0n,
    },
    postMigrationFeeNumberOfPeriods: 0,
    postMigrationFeePeriodFrequency: 0,
    postMigrationFeeReductionFactorBps: 0,
    postMigrationFeeSchedulerMode: ALCFeeSchedulerMode.Static,
    activationDelay: 0,
    activationType: ALCSegmentedV3ActivationType.Timestamp,
  };
}

export type ValidationResult = { ok: true } | { ok: false; error: string };

export function validateLaunchConfig(
  config: ALCSegmentedConfigV3,
  segments: ALCSegmentedV3Segment[],
): ValidationResult {
  try {
    validateALCSegmentedConfigV3(config, segments);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

// Curve capacity of the reviewed NadPad curve (offline, exact bigint math).
export function curveCapacity() {
  const segments = nadpadSegments();
  return {
    maxQuoteInputWei: maxQuoteInput(segments, NADPAD_CURVE.startSqrtPrice),
    maxBaseOutputRaw: maxBaseOutput(segments, NADPAD_CURVE.startSqrtPrice),
  };
}

// DEMO-only trade quote: real SDK math on the reviewed curve, no RPC.
// amountInWei = WETH spent; returns raw token units out (6 decimals).
// In GIWA mode this must be replaced by a live quote + wallet review.
export function demoBuyQuote(amountInWei: bigint): {
  amountOutRaw: bigint;
  nextSqrtPrice: bigint;
} {
  const result = segmentedExactInput(
    nadpadSegments(),
    NADPAD_CURVE.startSqrtPrice,
    amountInWei,
    false, // quote in -> base out
  );
  return {
    amountOutRaw: result.amountOut,
    nextSqrtPrice: result.nextSqrtPrice,
  };
}

// Re-export the Config #6 guard so pages use one check.
export { isBlockedConfig };

export function formatWeth(wei: bigint): string {
  const whole = wei / 10n ** 18n;
  const frac = wei % 10n ** 18n;
  const fracStr = frac.toString().padStart(18, "0").slice(0, 6);
  return `${whole}.${fracStr}`;
}

export function formatTokens(raw: bigint, decimals = 6): string {
  const whole = raw / 10n ** BigInt(decimals);
  const frac = raw % 10n ** BigInt(decimals);
  return `${whole.toLocaleString("en-US")}.${frac
    .toString()
    .padStart(decimals, "0")}`;
}
