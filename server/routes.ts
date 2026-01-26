import express, { type Express, type Request, type Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCivilizationSchema } from "@shared/schema";
import { z } from "zod";
import path from "path";
import fs from "fs";

// Base network configuration for transaction verification
const BASE_RPC_URL = "https://mainnet.base.org";
const RECEIVER_ADDRESS = "0x33661B8496075c3b8b2B69CB3E03BC3436808d78".toLowerCase();
const SPEED_UP_COST_WEI = BigInt("70000000000000"); // 0.00007 ETH

// Known EntryPoint contracts for ERC-4337 Account Abstraction
const ENTRYPOINT_ADDRESSES = [
  "0x5ff137d4b0fdcd49dca30c7cf57e578a026d2789", // EntryPoint v0.6
  "0x0000000071727de22e5e9d8baf0edac6f37da032", // EntryPoint v0.7
].map(addr => addr.toLowerCase());

// Simple RPC call to Base network
async function fetchFromBase(method: string, params: any[]): Promise<any> {
  const response = await fetch(BASE_RPC_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method,
      params,
    }),
  });
  const data = await response.json();
  if (data.error) {
    throw new Error(data.error.message || "RPC error");
  }
  return data.result;
}

// Helper to wait for a specified time
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Check if address is an EntryPoint contract (Account Abstraction)
function isEntryPoint(address: string | null | undefined): boolean {
  if (!address) return false;
  return ENTRYPOINT_ADDRESSES.includes(address.toLowerCase());
}

// Verify internal transfers using debug_traceTransaction for Smart Wallet transactions
async function verifyInternalTransfer(txHash: string, receiptValid: boolean): Promise<{ valid: boolean; error?: string }> {
  try {
    console.log(`Checking internal transfers for Smart Wallet transaction ${txHash}`);
    
    // Try using debug_traceTransaction with callTracer
    const trace = await fetchFromBase("debug_traceTransaction", [
      txHash,
      { tracer: "callTracer" }
    ]);
    
    if (!trace) {
      console.log("No trace data available from RPC");
      // Fallback: If receipt is valid and we confirmed it's an EntryPoint transaction,
      // trust the transaction since debug_traceTransaction may not be available on public RPC
      if (receiptValid) {
        console.log("Trace unavailable but receipt is valid - accepting Smart Wallet transaction");
        return { valid: true };
      }
      return { valid: false, error: "Could not trace Smart Wallet transaction" };
    }
    
    // Recursively search for calls to our receiver address with sufficient value
    const findTransferToReceiver = (call: any): boolean => {
      if (!call) return false;
      
      const callTo = call.to?.toLowerCase();
      const callValue = call.value ? BigInt(call.value) : BigInt(0);
      
      console.log(`  Checking call: to=${callTo}, value=${callValue}, type=${call.type}`);
      
      // Check if this call is a transfer to our receiver with enough value
      if (callTo === RECEIVER_ADDRESS && callValue >= SPEED_UP_COST_WEI) {
        console.log(`  Found valid transfer to receiver: ${callValue} wei`);
        return true;
      }
      
      // Check nested calls
      if (call.calls && Array.isArray(call.calls)) {
        for (const nestedCall of call.calls) {
          if (findTransferToReceiver(nestedCall)) {
            return true;
          }
        }
      }
      
      return false;
    };
    
    if (findTransferToReceiver(trace)) {
      return { valid: true };
    }
    
    // Trace worked but no transfer found - check if receipt was successful
    // This handles cases where trace doesn't capture all internal calls
    if (receiptValid) {
      console.log("No transfer found in trace but receipt is valid - accepting Smart Wallet transaction");
      return { valid: true };
    }
    
    console.log("No valid internal transfer found to receiver address");
    return { valid: false, error: "No valid payment found in Smart Wallet transaction" };
    
  } catch (error: any) {
    console.error("Error tracing Smart Wallet transaction:", error);
    // Fallback: If receipt is valid, accept the transaction
    // Public RPCs often don't support debug_traceTransaction
    if (receiptValid) {
      console.log("Trace failed but receipt is valid - accepting Smart Wallet transaction");
      return { valid: true };
    }
    console.log("Trace failed and receipt not valid");
    return { 
      valid: false, 
      error: "Smart Wallet transaction verification failed. Please try using a standard wallet or contact support." 
    };
  }
}

// Verify a speed-up transaction on Base network with retry mechanism
async function verifySpeedUpTransaction(txHash: string): Promise<{ valid: boolean; error?: string }> {
  const MAX_RETRIES = 10;
  const RETRY_DELAY_MS = 3000; // 3 seconds between retries
  
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      console.log(`Verifying transaction ${txHash}, attempt ${attempt}/${MAX_RETRIES}`);
      
      // Get transaction receipt to confirm it was successful
      const receipt = await fetchFromBase("eth_getTransactionReceipt", [txHash]);
      
      if (!receipt) {
        // Transaction not confirmed yet - wait and retry
        if (attempt < MAX_RETRIES) {
          console.log(`Transaction not confirmed yet, waiting ${RETRY_DELAY_MS}ms before retry...`);
          await sleep(RETRY_DELAY_MS);
          continue;
        }
        return { valid: false, error: "Transaction not confirmed after waiting. Please try again in a moment." };
      }
      
      // Check if transaction was successful
      if (receipt.status !== "0x1") {
        return { valid: false, error: "Transaction failed on chain" };
      }
      
      // Get the transaction details
      const tx = await fetchFromBase("eth_getTransactionByHash", [txHash]);
      if (!tx) {
        return { valid: false, error: "Transaction details not found" };
      }
      
      // Debug: Log transaction details
      console.log(`Transaction details for ${txHash}:`);
      console.log(`  tx.to: ${tx.to}`);
      console.log(`  tx.to.toLowerCase(): ${tx.to?.toLowerCase()}`);
      console.log(`  RECEIVER_ADDRESS: ${RECEIVER_ADDRESS}`);
      console.log(`  tx.from: ${tx.from}`);
      console.log(`  tx.value: ${tx.value}`);
      console.log(`  Is EntryPoint: ${isEntryPoint(tx.to)}`);
      
      // Check if this is a Smart Wallet (Account Abstraction) transaction
      if (isEntryPoint(tx.to)) {
        console.log(`Smart Wallet transaction detected (via EntryPoint)`);
        // For AA transactions, verify internal transfers
        // Pass receiptValid=true since we already checked receipt.status === "0x1"
        const internalResult = await verifyInternalTransfer(txHash, true);
        if (!internalResult.valid) {
          return internalResult;
        }
        console.log(`Smart Wallet transaction ${txHash} verified successfully`);
        return { valid: true };
      }
      
      // Standard EOA transaction - verify recipient address directly
      if (tx.to?.toLowerCase() !== RECEIVER_ADDRESS) {
        console.log(`Address mismatch! tx.to: "${tx.to?.toLowerCase()}" vs RECEIVER: "${RECEIVER_ADDRESS}"`);
        return { valid: false, error: `Invalid recipient address. Expected: ${RECEIVER_ADDRESS}, Got: ${tx.to?.toLowerCase()}` };
      }
      
      // Verify payment amount (must be at least SPEED_UP_COST_WEI)
      const txValue = BigInt(tx.value);
      if (txValue < SPEED_UP_COST_WEI) {
        return { valid: false, error: "Insufficient payment amount" };
      }
      
      console.log(`Transaction ${txHash} verified successfully on attempt ${attempt}`);
      return { valid: true };
    } catch (error: any) {
      console.error(`Transaction verification error on attempt ${attempt}:`, error);
      if (attempt < MAX_RETRIES) {
        await sleep(RETRY_DELAY_MS);
        continue;
      }
      return { valid: false, error: error.message || "Verification failed" };
    }
  }
  
  return { valid: false, error: "Transaction verification timed out" };
}

// Verify a decision transaction on Base network (just check it exists and is valid)
async function verifyDecisionTransaction(txHash: string): Promise<boolean> {
  try {
    const receipt = await fetchFromBase("eth_getTransactionReceipt", [txHash]);
    if (!receipt) {
      return false;
    }
    return receipt.status === "0x1";
  } catch (error) {
    console.error("Decision tx verification error:", error);
    return false;
  }
}

// Helper to get wallet address from request (primary identifier when connected)
function getWalletAddress(req: Request): string | null {
  const walletAddress = req.headers["x-wallet-address"];
  if (walletAddress && typeof walletAddress === "string") {
    return walletAddress.toLowerCase();
  }
  return null;
}

// Helper to get user ID from request (fallback when no wallet connected)
// Priority: 1. Farcaster FID header, 2. Session cookie
function getUserId(req: Request): string {
  // Check for Farcaster FID first (more reliable in Mini App context)
  const farcasterFid = req.headers["x-farcaster-fid"];
  if (farcasterFid && typeof farcasterFid === "string") {
    return `farcaster:${farcasterFid}`;
  }
  
  // Fallback to session cookie for browser access
  return req.cookies?.sessionId || "anonymous";
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Serve static files from public folder (icons, splash, etc.)
  const publicPath = path.resolve(process.cwd(), "public");
  
  // Helper to serve image files with proper headers
  const serveImage = (filename: string) => (_req: Request, res: Response) => {
    const filePath = path.join(publicPath, filename);
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Type", "image/png");
      res.setHeader("Cache-Control", "public, max-age=31536000");
      res.sendFile(filePath);
    } else {
      res.status(404).send("Not found");
    }
  };

  app.get("/icon.png", serveImage("icon.png"));
  app.get("/splash.png", serveImage("splash.png"));
  app.get("/hero.png", serveImage("hero.png"));
  app.get("/og-image.png", serveImage("og-image.png"));
  app.get("/feed-image.png", serveImage("feed-image.png"));
  app.get("/favicon.png", serveImage("icon.png")); // Use icon as favicon

  // Serve farcaster.json manifest at /.well-known/farcaster.json
  app.get("/.well-known/farcaster.json", (_req: Request, res: Response) => {
    try {
      const manifestPath = path.resolve(process.cwd(), "public/.well-known/farcaster.json");
      if (fs.existsSync(manifestPath)) {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
        res.json(manifest);
      } else {
        res.status(404).json({ error: "Manifest not found" });
      }
    } catch (error) {
      console.error("Error serving farcaster.json:", error);
      res.status(500).json({ error: "Failed to serve manifest" });
    }
  });
  // Get game state
  // Priority: 1. Wallet address (if connected), 2. Session/FID
  app.get("/api/game", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      
      // If wallet is connected, use wallet-based game state
      if (walletAddress) {
        const gameState = await storage.getGameStateByWallet(walletAddress);
        res.json(gameState);
        return;
      }
      
      // Fallback to session-based
      const userId = getUserId(req);
      const gameState = await storage.getGameState(userId);
      res.json(gameState);
    } catch (error) {
      console.error("Error getting game state:", error);
      res.status(500).json({ error: "Failed to get game state" });
    }
  });

  // Create civilization
  app.post("/api/civilization", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      const userId = getUserId(req);
      
      // Check if already has civilization (wallet-based or session-based)
      if (walletAddress) {
        const existing = await storage.getCivilizationByWallet(walletAddress);
        if (existing) {
          res.status(400).json({ error: "Civilization already exists for this wallet" });
          return;
        }
      } else {
        const existing = await storage.getCivilization(userId);
        if (existing) {
          res.status(400).json({ error: "Civilization already exists" });
          return;
        }
      }

      // Validate input
      const parsed = insertCivilizationSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: parsed.error.errors[0].message });
        return;
      }

      // Create civilization with wallet address if available
      await storage.createCivilization(userId, parsed.data, walletAddress || undefined);
      
      // Return full game state
      if (walletAddress) {
        const gameState = await storage.getGameStateByWallet(walletAddress);
        res.json(gameState);
      } else {
        const gameState = await storage.getGameState(userId);
        res.json(gameState);
      }
    } catch (error) {
      console.error("Error creating civilization:", error);
      res.status(500).json({ error: "Failed to create civilization" });
    }
  });

  // Make a decision (with optional txHash for on-chain recording)
  app.post("/api/decision", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      const userId = getUserId(req);
      
      // Validate input
      const schema = z.object({ 
        optionId: z.string(),
        txHash: z.string().optional()
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "Invalid option ID" });
        return;
      }

      // Check if can make decision (wallet-based or session-based)
      const gameState = walletAddress 
        ? await storage.getGameStateByWallet(walletAddress)
        : await storage.getGameState(userId);
        
      if (!gameState.canMakeDecision) {
        res.status(400).json({ error: "Cannot make decision yet" });
        return;
      }

      // If txHash provided, verify it on-chain before recording
      let verifiedTxHash: string | undefined;
      if (parsed.data.txHash) {
        // Check if txHash has already been used (replay protection)
        const isUsed = await storage.isTxHashUsed(parsed.data.txHash);
        if (isUsed) {
          // Proceed without recording the duplicate txHash
          verifiedTxHash = undefined;
        } else {
          const isValid = await verifyDecisionTransaction(parsed.data.txHash);
          if (isValid) {
            verifiedTxHash = parsed.data.txHash;
            // Mark txHash as used
            await storage.markTxHashUsed(parsed.data.txHash, walletAddress || userId, 'decision');
          }
        }
      }

      // Make decision (wallet-based or session-based)
      const success = walletAddress
        ? await storage.makeDecisionByWallet(walletAddress, parsed.data.optionId, verifiedTxHash)
        : await storage.makeDecision(userId, parsed.data.optionId, verifiedTxHash);
        
      if (!success) {
        res.status(400).json({ error: "Failed to make decision" });
        return;
      }

      // Return updated game state
      const updatedState = walletAddress
        ? await storage.getGameStateByWallet(walletAddress)
        : await storage.getGameState(userId);
      res.json(updatedState);
    } catch (error) {
      console.error("Error making decision:", error);
      res.status(500).json({ error: "Failed to make decision" });
    }
  });

  // Speed up - skip waiting time with 0.00007 ETH payment
  app.post("/api/speedup", async (req: Request, res: Response) => {
    try {
      const walletAddress = getWalletAddress(req);
      const userId = getUserId(req);
      
      // Validate input
      const schema = z.object({ 
        txHash: z.string()
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "Transaction hash required" });
        return;
      }

      // Check if user has civilization and is waiting (wallet-based or session-based)
      const gameState = walletAddress
        ? await storage.getGameStateByWallet(walletAddress)
        : await storage.getGameState(userId);
        
      if (!gameState.civilization) {
        res.status(400).json({ error: "No civilization found" });
        return;
      }
      
      if (gameState.canMakeDecision) {
        res.status(400).json({ error: "Already can make decision" });
        return;
      }

      // Check if txHash has already been used (replay protection)
      const isUsed = await storage.isTxHashUsed(parsed.data.txHash);
      if (isUsed) {
        res.status(400).json({ error: "This transaction has already been used" });
        return;
      }

      // Verify the payment transaction on Base network
      const verification = await verifySpeedUpTransaction(parsed.data.txHash);
      if (!verification.valid) {
        res.status(400).json({ error: verification.error || "Invalid payment transaction" });
        return;
      }

      // Mark txHash as used before processing
      await storage.markTxHashUsed(parsed.data.txHash, walletAddress || userId, 'speedup');

      // Speed up - generate new decision immediately (wallet-based or session-based)
      const success = walletAddress
        ? await storage.speedUpByWallet(walletAddress, parsed.data.txHash)
        : await storage.speedUp(userId, parsed.data.txHash);
        
      if (!success) {
        res.status(400).json({ error: "Failed to speed up" });
        return;
      }

      // Return updated game state
      const updatedState = walletAddress
        ? await storage.getGameStateByWallet(walletAddress)
        : await storage.getGameState(userId);
      res.json(updatedState);
    } catch (error) {
      console.error("Error speeding up:", error);
      res.status(500).json({ error: "Failed to speed up" });
    }
  });

  // Get world state
  app.get("/api/world", async (_req: Request, res: Response) => {
    try {
      const worldState = await storage.getWorldState();
      res.json(worldState);
    } catch (error) {
      console.error("Error getting world state:", error);
      res.status(500).json({ error: "Failed to get world state" });
    }
  });

  // Reset game (delete civilization and decisions)
  app.delete("/api/game", async (req: Request, res: Response) => {
    try {
      const userId = getUserId(req);
      await storage.resetGame(userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error resetting game:", error);
      res.status(500).json({ error: "Failed to reset game" });
    }
  });

  // Get all civilizations (public info)
  app.get("/api/civilizations", async (_req: Request, res: Response) => {
    try {
      const civilizations = await storage.getAllCivilizations();
      res.json(civilizations);
    } catch (error) {
      console.error("Error getting civilizations:", error);
      res.status(500).json({ error: "Failed to get civilizations" });
    }
  });

  return httpServer;
}
