import { sdk } from "@farcaster/miniapp-sdk";

let cachedFid: string | null = null;

export async function initializeFarcaster(): Promise<string | null> {
  try {
    const context = await sdk.context;
    if (context?.user?.fid) {
      cachedFid = String(context.user.fid);
      console.log("Farcaster FID cached:", cachedFid);
      sdk.actions.ready();
      return cachedFid;
    }
  } catch (e) {
    console.log("Not in Farcaster context");
  }
  
  return null;
}

export async function getFarcasterFid(): Promise<string | null> {
  if (cachedFid) return cachedFid;
  return initializeFarcaster();
}

export function getCachedFid(): string | null {
  return cachedFid;
}

export function setCachedFid(fid: string | null): void {
  cachedFid = fid;
}
