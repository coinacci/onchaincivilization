import { sdk } from "@farcaster/miniapp-sdk";

export const BASE_CHAIN_ID = 8453;
export const BASE_CHAIN_ID_HEX = "0x2105";

const DATA_SUFFIX = "0x62635f34713078653466330b0080218021802180218021802180218021";

export const BASE_NETWORK_PARAMS = {
  chainId: BASE_CHAIN_ID_HEX,
  chainName: "Base",
  nativeCurrency: {
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: ["https://mainnet.base.org"],
  blockExplorerUrls: ["https://basescan.org"],
};

export const RECEIVER_ADDRESS = "0x33661B8496075c3b8b2B69CB3E03BC3436808d78";
export const SPEED_UP_COST = "0.00007"; // ETH
export const SPEED_UP_COST_WEI = "70000000000000"; // 0.00007 ETH in wei

export async function getProvider(): Promise<any> {
  try {
    if (sdk && sdk.wallet && typeof sdk.wallet.getEthereumProvider === "function") {
      const miniAppProvider = await sdk.wallet.getEthereumProvider();
      if (miniAppProvider) {
        return miniAppProvider;
      }
    }
  } catch (e) {
    console.log("Mini App provider not available");
  }
  
  if (typeof window !== "undefined" && (window as any).ethereum) {
    return (window as any).ethereum;
  }
  
  return null;
}

export async function sendDecisionTransaction(
  decisionId: string,
  optionId: string,
  civilizationId: string
): Promise<{ hash: string }> {
  const provider = await getProvider();
  if (!provider) {
    throw new Error("No wallet provider available");
  }

  const accounts = await provider.request({ method: "eth_accounts" });
  if (!accounts || accounts.length === 0) {
    throw new Error("Wallet not connected");
  }

  const chainIdHex = await provider.request({ method: "eth_chainId" });
  const chainId = parseInt(chainIdHex, 16);
  if (chainId !== BASE_CHAIN_ID) {
    throw new Error("Please switch to Base network");
  }

  const fromAddress = accounts[0];
  
  const message = `decision:${decisionId}:${optionId}:${civilizationId}`;
  const encoder = new TextEncoder();
  const bytes = encoder.encode(message);
  const dataHex = "0x" + Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');

  const dataWithSuffix = dataHex + DATA_SUFFIX.replace("0x", "");

  const txParams = {
    from: fromAddress,
    to: RECEIVER_ADDRESS,
    value: "0x0",
    data: dataWithSuffix,
  };

  const txHash = await provider.request({
    method: "eth_sendTransaction",
    params: [txParams],
  });

  return { hash: txHash };
}

export async function sendSpeedUpTransaction(): Promise<{ hash: string }> {
  const provider = await getProvider();
  if (!provider) {
    throw new Error("No wallet provider available");
  }

  const accounts = await provider.request({ method: "eth_accounts" });
  if (!accounts || accounts.length === 0) {
    throw new Error("Wallet not connected");
  }

  const chainIdHex = await provider.request({ method: "eth_chainId" });
  const chainId = parseInt(chainIdHex, 16);
  if (chainId !== BASE_CHAIN_ID) {
    throw new Error("Please switch to Base network");
  }

  const fromAddress = accounts[0];

  const txParams = {
    from: fromAddress,
    to: RECEIVER_ADDRESS,
    value: "0x" + BigInt(SPEED_UP_COST_WEI).toString(16),
    data: DATA_SUFFIX,
  };

  const txHash = await provider.request({
    method: "eth_sendTransaction",
    params: [txParams],
  });

  return { hash: txHash };
}

export async function isWalletConnected(): Promise<boolean> {
  const provider = await getProvider();
  if (!provider) return false;
  
  try {
    const accounts = await provider.request({ method: "eth_accounts" });
    return accounts && accounts.length > 0;
  } catch {
    return false;
  }
}

export async function getConnectedAddress(): Promise<string | null> {
  const provider = await getProvider();
  if (!provider) return null;
  
  try {
    const accounts = await provider.request({ method: "eth_accounts" });
    return accounts && accounts.length > 0 ? accounts[0] : null;
  } catch {
    return null;
  }
}

export async function isOnBaseNetwork(): Promise<boolean> {
  const provider = await getProvider();
  if (!provider) return false;
  
  try {
    const chainIdHex = await provider.request({ method: "eth_chainId" });
    const chainId = parseInt(chainIdHex, 16);
    return chainId === BASE_CHAIN_ID;
  } catch {
    return false;
  }
}

// Cached connected wallet address for API requests
let cachedWalletAddress: string | null = null;

export function getCachedWalletAddress(): string | null {
  return cachedWalletAddress;
}

export function setCachedWalletAddress(address: string | null): void {
  cachedWalletAddress = address?.toLowerCase() || null;
}
