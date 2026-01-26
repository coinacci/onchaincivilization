import { QueryClient, QueryFunction } from "@tanstack/react-query";
import { getCachedFid } from "./farcaster";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

const STORAGE_KEY = "farcaster_fid";
const WALLET_STORAGE_KEY = "connected_wallet_address";

let cachedWalletAddress: string | null = null;

export function setCachedWalletAddress(address: string | null) {
  cachedWalletAddress = address;
  if (address) {
    try {
      localStorage.setItem(WALLET_STORAGE_KEY, address);
    } catch (e) {}
  } else {
    try {
      localStorage.removeItem(WALLET_STORAGE_KEY);
    } catch (e) {}
  }
}

export function getCachedWalletAddress(): string | null {
  if (cachedWalletAddress) return cachedWalletAddress;
  try {
    return localStorage.getItem(WALLET_STORAGE_KEY);
  } catch (e) {
    return null;
  }
}

function getHeaders(includeContentType: boolean = false): HeadersInit {
  const headers: Record<string, string> = {};
  
  if (includeContentType) {
    headers["Content-Type"] = "application/json";
  }
  
  const walletAddress = getCachedWalletAddress();
  if (walletAddress) {
    headers["X-Wallet-Address"] = walletAddress;
  }
  
  let fid = getCachedFid();
  if (!fid) {
    try {
      fid = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
    }
  }
  
  if (fid) {
    headers["X-Farcaster-FID"] = fid;
  }
  
  return headers;
}

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
  const res = await fetch(url, {
    method,
    headers: getHeaders(!!data),
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return res;
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const res = await fetch(queryKey.join("/") as string, {
      credentials: "include",
      headers: getHeaders(),
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
