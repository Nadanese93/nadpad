// Live read-only GIWA Sepolia reads (no wallet, no signing, no broadcast).
// Uses a viem public client against the public GIWA Sepolia RPC.
// Only genuinely on-chain facts are read: latest block, and the real LAUT
// token contract (name / symbol / decimals / totalSupply) plus the creator's
// LAUT balance. If the RPC is unreachable, callers must show an explicit
// unavailable state — never substitute DEMO numbers as live data.
import { createPublicClient, erc20Abi, http } from "viem";
import { CHAIN } from "@/config";
import { giwaSepolia } from "@/lib/sdk";

// Real LAUT token, launched 30 Nov 2026 by the GIWA burner on GIWA Sepolia.
export const LAUT_ADDRESS =
  "0xB34A55487aB6cF820E82a538678A8bce3D309D79" as const;
export const LAUT_CREATOR =
  "0x5128fc0eE20227154609f1101e94659DAf0689F6" as const;

const publicClient = createPublicClient({
  chain: giwaSepolia,
  transport: http(CHAIN.rpcUrl),
});

export type LiveChainData = {
  blockNumber: bigint;
  laut: {
    name: string;
    symbol: string;
    decimals: number;
    totalSupply: bigint;
  };
  creatorLautBalance: bigint;
};

export async function fetchLiveChain(): Promise<LiveChainData> {
  const [blockNumber, name, symbol, decimals, totalSupply, creatorLautBalance] =
    await Promise.all([
      publicClient.getBlockNumber(),
      publicClient.readContract({
        address: LAUT_ADDRESS,
        abi: erc20Abi,
        functionName: "name",
      }),
      publicClient.readContract({
        address: LAUT_ADDRESS,
        abi: erc20Abi,
        functionName: "symbol",
      }),
      publicClient.readContract({
        address: LAUT_ADDRESS,
        abi: erc20Abi,
        functionName: "decimals",
      }),
      publicClient.readContract({
        address: LAUT_ADDRESS,
        abi: erc20Abi,
        functionName: "totalSupply",
      }),
      publicClient.readContract({
        address: LAUT_ADDRESS,
        abi: erc20Abi,
        functionName: "balanceOf",
        args: [LAUT_CREATOR],
      }),
    ]);
  return {
    blockNumber,
    laut: { name, symbol, decimals, totalSupply },
    creatorLautBalance,
  };
}
