import { z } from "zod";
import { pgTable, text, integer, jsonb, bigint, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";

// ============= DRIZZLE DATABASE TABLES =============

// Civilizations table
export const civilizations = pgTable("civilizations", {
  id: varchar("id", { length: 36 }).primaryKey(),
  sessionId: varchar("session_id", { length: 255 }).notNull(),
  walletAddress: varchar("wallet_address", { length: 42 }), // Ethereum address (0x + 40 hex chars)
  name: varchar("name", { length: 50 }).notNull(),
  motto: varchar("motto", { length: 100 }),
  stats: jsonb("stats").notNull().$type<{
    stability: number;
    influence: number;
    knowledge: number;
    prosperity: number;
  }>(),
  era: varchar("era", { length: 20 }).notNull(),
  traits: jsonb("traits").notNull().$type<string[]>(),
  flags: jsonb("flags").notNull().$type<string[]>(),
  decisionHistory: jsonb("decision_history").notNull().$type<{
    decisionId: string;
    optionId: string;
    title: string;
    optionText: string;
    axis: string;
    timestamp: number;
    txHash?: string;
  }[]>(),
  currentDecision: jsonb("current_decision").$type<{
    id: string;
    title: string;
    description: string;
    axis: string;
    options: {
      id: string;
      text: string;
      shortTermEffect: string;
      longTermHint: string;
      statChanges: { stability?: number; influence?: number; knowledge?: number; prosperity?: number };
      traitInfluence?: string;
      flagInfluence?: string;
    }[];
    timestamp: number;
  } | null>(),
  events: jsonb("events").notNull().$type<{
    id: string;
    type: string;
    title: string;
    description: string;
    effects: { stability?: number; influence?: number; knowledge?: number; prosperity?: number };
    timestamp: number;
    duration?: number;
    i18nParams?: { actorName: string; impact: number; stat: string };
  }[]>(),
  lastDecisionTime: bigint("last_decision_time", { mode: "number" }),
  createdAt: bigint("created_at", { mode: "number" }).notNull(),
});

// Used transaction hashes (for replay protection)
export const usedTransactions = pgTable("used_transactions", {
  txHash: varchar("tx_hash", { length: 66 }).primaryKey(),
  sessionId: varchar("session_id", { length: 255 }).notNull(),
  type: varchar("type", { length: 20 }).notNull(), // 'decision' or 'speedup'
  createdAt: bigint("created_at", { mode: "number" }).notNull(),
});

// World state table (single row)
export const worldState = pgTable("world_state", {
  id: integer("id").primaryKey().default(1),
  globalTrust: integer("global_trust").notNull().default(50),
  globalConflict: integer("global_conflict").notNull().default(30),
  globalInnovation: integer("global_innovation").notNull().default(40),
  globalCentralization: integer("global_centralization").notNull().default(45),
  currentEra: varchar("current_era", { length: 20 }).notNull().default("nomadic"),
  activeGlobalEvents: jsonb("active_global_events").notNull().$type<{
    id: string;
    type: string;
    title: string;
    description: string;
    effects: { stability?: number; influence?: number; knowledge?: number; prosperity?: number };
    timestamp: number;
    duration?: number;
    i18nParams?: { actorName: string; impact: number; stat: string };
  }[]>().default([]),
  totalCivilizations: integer("total_civilizations").notNull().default(0),
  lastUpdate: bigint("last_update", { mode: "number" }).notNull(),
  previousTrust: integer("previous_trust").default(50),
  previousConflict: integer("previous_conflict").default(30),
  previousInnovation: integer("previous_innovation").default(40),
  previousCentralization: integer("previous_centralization").default(45),
  lastSnapshotTime: bigint("last_snapshot_time", { mode: "number" }),
});

// ============= ZOD SCHEMAS =============

// Core Stats
export const coreStats = z.object({
  stability: z.number().min(0).max(100),
  influence: z.number().min(0).max(100),
  knowledge: z.number().min(0).max(100),
  prosperity: z.number().min(0).max(100),
});

export type CoreStats = z.infer<typeof coreStats>;

// Traits (visible)
export const traitTypes = [
  "rational",
  "brutal",
  "diplomatic",
  "elitist",
  "chaotic",
  "innovative",
  "traditional",
  "mercantile",
] as const;

export type TraitType = (typeof traitTypes)[number];

// Flags (hidden/semi-hidden)
export const flagTypes = [
  "low_trust",
  "centralized_power",
  "isolationist",
  "fragile_unity",
  "expansionist",
  "decentralized",
  "cosmopolitan",
  "resilient",
] as const;

export type FlagType = (typeof flagTypes)[number];

// Eras
export const eraTypes = [
  "nomadic",
  "city_state",
  "kingdom",
  "empire",
  "industrial",
  "digital_nation",
] as const;

export type EraType = (typeof eraTypes)[number];

export const eraNames: Record<EraType, string> = {
  nomadic: "Nomadic Era",
  city_state: "City-State Era",
  kingdom: "Kingdom Era",
  empire: "Empire Era",
  industrial: "Industrial Era",
  digital_nation: "Digital Nation Era",
};

// Decision axes
export const decisionAxes = ["knowledge", "trade", "power", "culture"] as const;
export type DecisionAxis = (typeof decisionAxes)[number];

// Decision
export const decisionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  axis: z.enum(decisionAxes),
  options: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      shortTermEffect: z.string(),
      longTermHint: z.string(),
      statChanges: coreStats.partial(),
      traitInfluence: z.enum(traitTypes).optional(),
      flagInfluence: z.enum(flagTypes).optional(),
    })
  ),
  timestamp: z.number(),
});

export type Decision = z.infer<typeof decisionSchema>;

// Decision record (made decision)
export const decisionRecordSchema = z.object({
  decisionId: z.string(),
  optionId: z.string(),
  title: z.string(),
  optionText: z.string(),
  axis: z.enum(decisionAxes),
  timestamp: z.number(),
  txHash: z.string().optional(),
});

export type DecisionRecord = z.infer<typeof decisionRecordSchema>;

// Event types
export const eventTypes = ["personal", "global", "era_advance", "era_decline"] as const;
export type EventType = (typeof eventTypes)[number];

export const eventSchema = z.object({
  id: z.string(),
  type: z.enum(eventTypes),
  title: z.string(),
  description: z.string(),
  effects: coreStats.partial(),
  timestamp: z.number(),
  duration: z.number().optional(), // in hours, for global events
  i18nParams: z.object({
    actorName: z.string(),
    impact: z.number(),
    stat: z.string(),
  }).optional(), // For cross-civ impact events
});

export type GameEvent = z.infer<typeof eventSchema>;

// Civilization
export const civilizationSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(50),
  motto: z.string().max(100).optional(),
  stats: coreStats,
  era: z.enum(eraTypes),
  traits: z.array(z.enum(traitTypes)),
  flags: z.array(z.enum(flagTypes)),
  decisionHistory: z.array(decisionRecordSchema),
  lastDecisionTime: z.number().nullable(),
  createdAt: z.number(),
});

export type Civilization = z.infer<typeof civilizationSchema>;

export const insertCivilizationSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name too long"),
  motto: z.string().max(100, "Motto too long").optional(),
});

export type InsertCivilization = z.infer<typeof insertCivilizationSchema>;

// World State
export const worldStateSchema = z.object({
  globalTrust: z.number().min(0).max(100),
  globalConflict: z.number().min(0).max(100),
  globalInnovation: z.number().min(0).max(100),
  globalCentralization: z.number().min(0).max(100),
  currentEra: z.enum(eraTypes),
  activeGlobalEvents: z.array(eventSchema),
  totalCivilizations: z.number(),
  lastUpdate: z.number(),
  previousTrust: z.number().min(0).max(100).optional(),
  previousConflict: z.number().min(0).max(100).optional(),
  previousInnovation: z.number().min(0).max(100).optional(),
  previousCentralization: z.number().min(0).max(100).optional(),
  lastSnapshotTime: z.number().optional(),
});

export type WorldState = z.infer<typeof worldStateSchema>;

// Game state for frontend
export const gameStateSchema = z.object({
  civilization: civilizationSchema.nullable(),
  currentDecision: decisionSchema.nullable(),
  recentEvents: z.array(eventSchema),
  worldState: worldStateSchema,
  canMakeDecision: z.boolean(),
  nextDecisionTime: z.number().nullable(),
});

export type GameState = z.infer<typeof gameStateSchema>;

// Keep existing user schema for compatibility
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };
