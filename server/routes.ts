import express, { type Express, type Request, type Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCivilizationSchema } from "@shared/schema";
import { z } from "zod";
import path from "path";
import fs from "fs";

// Helper to get user ID from request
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
  app.get("/api/game", async (req: Request, res: Response) => {
    try {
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
      const userId = getUserId(req);
      
      // Check if already has civilization
      const existing = await storage.getCivilization(userId);
      if (existing) {
        res.status(400).json({ error: "Civilization already exists" });
        return;
      }

      // Validate input
      const parsed = insertCivilizationSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: parsed.error.errors[0].message });
        return;
      }

      await storage.createCivilization(userId, parsed.data);
      
      // Return full game state (includes first decision)
      const gameState = await storage.getGameState(userId);
      res.json(gameState);
    } catch (error) {
      console.error("Error creating civilization:", error);
      res.status(500).json({ error: "Failed to create civilization" });
    }
  });

  // Make a decision
  app.post("/api/decision", async (req: Request, res: Response) => {
    try {
      const userId = getUserId(req);
      
      // Validate input
      const schema = z.object({ optionId: z.string() });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: "Invalid option ID" });
        return;
      }

      // Check if can make decision
      const gameState = await storage.getGameState(userId);
      if (!gameState.canMakeDecision) {
        res.status(400).json({ error: "Cannot make decision yet" });
        return;
      }

      const success = await storage.makeDecision(userId, parsed.data.optionId);
      if (!success) {
        res.status(400).json({ error: "Failed to make decision" });
        return;
      }

      // Return updated game state
      const updatedState = await storage.getGameState(userId);
      res.json(updatedState);
    } catch (error) {
      console.error("Error making decision:", error);
      res.status(500).json({ error: "Failed to make decision" });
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
